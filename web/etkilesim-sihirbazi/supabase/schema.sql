-- Etkileşim Sihirbazı — veritabanı şeması (Supabase / Postgres)
-- Supabase panelinde: SQL Editor → bu dosyanın tamamını yapıştır → Run. Sonra seed.sql.
-- Puanlama kuralları "Merdiven Ligi: Ödev ve Puan Sistemi" belgesinden.

-- gen_random_uuid() Postgres 13+ içinde hazır.

-- ───────────── Profiller ─────────────
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  full_name text not null default '',
  phone text,
  instagram text,
  role text not null default 'uye' check (role in ('uye', 'admin')),
  show_on_leaderboard boolean not null default true,
  created_at timestamptz not null default now()
);

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;

create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, full_name, phone)
  values (new.id, new.email,
          coalesce(new.raw_user_meta_data ->> 'full_name', ''),
          new.raw_user_meta_data ->> 'phone')
  on conflict (id) do nothing;
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- Üye kendi rolünü değiştiremez
create or replace function public.protect_role() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if new.role is distinct from old.role and not public.is_admin() and auth.uid() is not null then
    new.role := old.role;
  end if;
  return new;
end $$;

drop trigger if exists profiles_protect_role on public.profiles;
create trigger profiles_protect_role before update on public.profiles
  for each row execute function public.protect_role();

-- ───────────── Ürünler (eğitim, atölye, içerik paketi, hizmet) ─────────────
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  kind text not null check (kind in ('merdiven', 'paket', 'atolye', 'icerik', 'hizmet')),
  category text,                       -- içerik paketlerinde kategori (Partnerlik, Doğal Ürünler)
  title text not null,
  tagline text not null default '',
  description text not null default '',
  bullets text[] not null default '{}',
  price integer,                       -- TL; boşsa "teklif al"
  old_price integer,                   -- üstü çizili fiyat
  price_note text,                     -- "tek seferlik", "aylık" ...
  payment_url text,                    -- iyzico / PayTR / Shopier ödeme linki
  level integer,                       -- merdiven basamağı 1-3
  has_league boolean not null default false,
  bonus_cap integer not null default 70,
  half_points_when_late boolean not null default true,
  is_published boolean not null default true,
  sort integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.modules (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  title text not null,
  sort integer not null default 0
);

create table if not exists public.lessons (
  id uuid primary key default gen_random_uuid(),
  module_id uuid not null references public.modules(id) on delete cascade,
  code text,
  title text not null,
  summary text not null default '',
  video_path text,                     -- "videolar" kovasında yol ya da https:// MP4 adresi
  duration_sec integer not null default 0,
  points integer not null default 1,   -- izlenince kazanılan puan
  sort integer not null default 0
);

create table if not exists public.assignments (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  module_id uuid references public.modules(id) on delete set null,
  code text not null,
  title text not null,
  description text not null default '',
  proof_hint text not null default '',
  proof_kind text not null default 'herhangi' check (proof_kind in ('link', 'dosya', 'metin', 'herhangi')),
  points integer not null default 10,
  required boolean not null default false,
  due_week integer not null default 1,  -- üyenin kendi başlangıcından n. haftanın son günü (n*7. gün 23:59)
  sort integer not null default 0
);

-- ───────────── Dönemler ve kayıtlar ─────────────
create table if not exists public.cohorts (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  name text not null,
  starts_on date not null,              -- dönemin ilk pazartesisi
  weeks integer not null default 4,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.enrollments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade,
  cohort_id uuid references public.cohorts(id) on delete set null,
  note text,
  created_at timestamptz not null default now(),
  unique (user_id, product_id)
);

-- Kişisel saat: her üyenin programı kendi başlangıcından işler (30 gün). Yönetici gerekirse elle düzeltir.
alter table public.enrollments add column if not exists started_at timestamptz not null default now();
alter table public.products add column if not exists reward_points integer not null default 180;
alter table public.products add column if not exists reward_days integer not null default 30;

-- Lig grubu = aynı takvim ayında başlayanlar. Kayıt açılınca o ayın grubu yoksa kurulur ve üye eklenir.
create unique index if not exists cohorts_urun_ay on public.cohorts (product_id, starts_on);
create or replace function public.aylik_grup() returns trigger
language plpgsql security definer set search_path = public as $$
declare
  p public.products;
  v_ay date;
  v_id uuid;
  aylar text[] := array['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
begin
  if new.cohort_id is not null then return new; end if;
  select * into p from public.products where id = new.product_id;
  if not coalesce(p.has_league, false) then return new; end if;
  v_ay := date_trunc('month', new.started_at at time zone 'Europe/Istanbul')::date;
  insert into public.cohorts (product_id, name, starts_on, weeks)
  values (new.product_id, aylar[extract(month from v_ay)::int] || ' ' || extract(year from v_ay)::int || ' başlayanlar', v_ay, 4)
  on conflict (product_id, starts_on) do nothing;
  select id into v_id from public.cohorts where product_id = new.product_id and starts_on = v_ay;
  new.cohort_id := v_id;
  return new;
end $$;
drop trigger if exists enrollments_aylik_grup on public.enrollments;
create trigger enrollments_aylik_grup before insert on public.enrollments
  for each row execute function public.aylik_grup();

create or replace function public.is_enrolled(p_product uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.enrollments where user_id = auth.uid() and product_id = p_product);
$$;

-- ───────────── İzleme ilerlemesi ─────────────
create table if not exists public.lesson_progress (
  user_id uuid not null references public.profiles(id) on delete cascade,
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  watched_sec integer not null default 0,
  position_sec integer not null default 0,
  completed boolean not null default false,
  completed_at timestamptz,
  updated_at timestamptz not null default now(),
  primary key (user_id, lesson_id)
);

-- Oynatıcı her ~10 sn'de çağırır. İzlenen süre sunucuda sınırlanır (ileri sarıp puan toplanamaz).
create or replace function public.track_progress(p_lesson uuid, p_position integer, p_watched integer, p_duration integer default null)
returns table (watched_sec integer, completed boolean)
language plpgsql security definer set search_path = public as $$
declare
  v_uid uuid := auth.uid();
  v_product uuid;
  v_duration integer;
  v_prev public.lesson_progress;
  v_allowed integer;
  v_watched integer;
  v_done boolean;
begin
  if v_uid is null then raise exception 'Giriş gerekli'; end if;
  select m.product_id, l.duration_sec into v_product, v_duration
    from public.lessons l join public.modules m on m.id = l.module_id where l.id = p_lesson;
  if v_product is null then raise exception 'Ders bulunamadı'; end if;
  if not exists (select 1 from public.enrollments e where e.user_id = v_uid and e.product_id = v_product) then
    raise exception 'Bu eğitime erişiminiz yok';
  end if;
  if coalesce(v_duration, 0) = 0 and coalesce(p_duration, 0) > 0 then
    update public.lessons set duration_sec = p_duration where id = p_lesson;
    v_duration := p_duration;
  end if;

  select * into v_prev from public.lesson_progress lp where lp.user_id = v_uid and lp.lesson_id = p_lesson;
  if v_prev.user_id is null then
    v_allowed := least(greatest(p_watched, 0), 20);
  else
    v_allowed := least(greatest(p_watched, 0), 60,
                       ceil(extract(epoch from (now() - v_prev.updated_at)))::integer + 5);
  end if;
  v_watched := coalesce(v_prev.watched_sec, 0) + v_allowed;
  if v_duration > 0 then v_watched := least(v_watched, v_duration); end if;
  v_done := coalesce(v_prev.completed, false) or (v_duration > 0 and v_watched >= v_duration * 0.9);

  insert into public.lesson_progress as lp (user_id, lesson_id, watched_sec, position_sec, completed, completed_at, updated_at)
  values (v_uid, p_lesson, v_watched, greatest(p_position, 0), v_done, case when v_done then now() end, now())
  on conflict (user_id, lesson_id) do update
    set watched_sec = excluded.watched_sec,
        position_sec = excluded.position_sec,
        completed = excluded.completed,
        completed_at = coalesce(lp.completed_at, excluded.completed_at),
        updated_at = now();

  return query select v_watched, v_done;
end $$;

-- ───────────── Ödev teslimleri: otomatik puanlama ─────────────
create table if not exists public.submissions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  assignment_id uuid not null references public.assignments(id) on delete cascade,
  cohort_id uuid references public.cohorts(id) on delete set null,
  link text,
  file_path text,
  note text,
  status text not null default 'onaylandi' check (status in ('onaylandi', 'reddedildi')),
  points integer not null default 0,
  is_late boolean not null default false,
  admin_note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, assignment_id)
);

-- Teslimde puan kendiliğinden yazılır: zamanında tam puan, son günden sonra yarım puan.
-- Yönetici reddederse puan 0 olur; yeniden onaylarsa puan geri gelir.
create or replace function public.score_submission() returns trigger
language plpgsql security definer set search_path = public as $$
declare
  a public.assignments;
  p public.products;
  v_cohort uuid;
  v_bas timestamptz;
  v_deadline timestamptz;
begin
  select * into a from public.assignments where id = new.assignment_id;
  select * into p from public.products where id = a.product_id;

  if tg_op = 'INSERT' then
    select e.cohort_id, e.started_at into v_cohort, v_bas from public.enrollments e
      where e.user_id = new.user_id and e.product_id = a.product_id;
    if not found then raise exception 'Bu eğitime kayıtlı değilsiniz'; end if;
    if coalesce(new.link, '') = '' and coalesce(new.file_path, '') = '' and coalesce(new.note, '') = '' then
      raise exception 'Kanıt olarak link, dosya ya da açıklama ekleyin';
    end if;
    new.cohort_id := v_cohort;
    v_deadline := (((v_bas at time zone 'Europe/Istanbul')::date + (a.due_week * 7 - 1))::timestamp + time '23:59:59') at time zone 'Europe/Istanbul';
    new.is_late := now() > v_deadline;
    new.status := 'onaylandi';
    new.admin_note := null;
    new.points := case when new.is_late and p.half_points_when_late then ceil(a.points / 2.0)::integer else a.points end;
    new.created_at := now();
  elsif tg_op = 'UPDATE' then
    if not public.is_admin() and auth.uid() is not null then
      raise exception 'Teslimleri sadece yönetici değiştirebilir';
    end if;
    if new.status = 'reddedildi' and old.status <> 'reddedildi' then
      new.points := 0;
    elsif new.status = 'onaylandi' and old.status = 'reddedildi' and new.points = 0 then
      new.points := case when new.is_late and p.half_points_when_late then ceil(a.points / 2.0)::integer else a.points end;
    end if;
  end if;
  new.updated_at := now();
  return new;
end $$;

drop trigger if exists submissions_score on public.submissions;
create trigger submissions_score before insert or update on public.submissions
  for each row execute function public.score_submission();

-- ───────────── Bonus puanlar (ilk sipariş, haftanın içeriği...) ─────────────
create table if not exists public.bonuses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  cohort_id uuid not null references public.cohorts(id) on delete cascade,
  points integer not null,
  reason text not null,
  created_by uuid references public.profiles(id),
  created_at timestamptz not null default now()
);

-- ───────────── Günlük görevler: her gün 1 içerik (+3) ve 3 story (+1); 7 gün tam seri +5 ─────────────
-- Üyenin kendi saatine göre: daily_start_day. günde açılır, daily_days gün sürer (varsayılan 8.–28. gün).
-- Teslim sadece o günün tarihine yazılır (geriye dönük giriş yok); puan teslimde kendiliğinden gelir.
alter table public.products add column if not exists daily_start_day integer not null default 8;
alter table public.products add column if not exists daily_days integer not null default 21;
alter table public.products add column if not exists daily_content_points integer not null default 3;
alter table public.products add column if not exists daily_story_points integer not null default 1;
alter table public.products add column if not exists streak_points integer not null default 5;

create table if not exists public.daily_tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade,
  day date not null,
  day_no integer not null,
  kind text not null check (kind in ('icerik', 'story')),
  link text,
  file_path text,
  note text,
  status text not null default 'onaylandi' check (status in ('onaylandi', 'reddedildi')),
  points integer not null default 0,
  admin_note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, product_id, day, kind)
);

create or replace function public.score_daily() returns trigger
language plpgsql security definer set search_path = public as $$
declare
  p public.products;
  v_bas timestamptz;
  v_tam integer;
begin
  select * into p from public.products where id = new.product_id;
  v_tam := case when new.kind = 'icerik' then p.daily_content_points else p.daily_story_points end;
  if tg_op = 'INSERT' then
    select e.started_at into v_bas from public.enrollments e where e.user_id = new.user_id and e.product_id = new.product_id;
    if not found then raise exception 'Bu eğitime kayıtlı değilsiniz'; end if;
    if not p.has_league then raise exception 'Bu eğitimde günlük görev yok'; end if;
    if coalesce(new.link, '') = '' and coalesce(new.file_path, '') = '' then
      raise exception 'Kanıt olarak link ya da ekran görüntüsü ekleyin';
    end if;
    new.day := (now() at time zone 'Europe/Istanbul')::date;
    new.day_no := new.day - (v_bas at time zone 'Europe/Istanbul')::date + 1;
    if new.day_no < p.daily_start_day then
      raise exception 'Günlük görevler %. gününde açılır', p.daily_start_day;
    end if;
    if new.day_no >= p.daily_start_day + p.daily_days then
      raise exception 'Günlük görev süresi bitti';
    end if;
    new.status := 'onaylandi';
    new.admin_note := null;
    new.points := v_tam;
    new.created_at := now();
  elsif tg_op = 'UPDATE' then
    if not public.is_admin() and auth.uid() is not null then
      raise exception 'Günlük görevleri sadece yönetici değiştirebilir';
    end if;
    if new.status = 'reddedildi' then new.points := 0;
    elsif old.status = 'reddedildi' then new.points := v_tam;
    end if;
  end if;
  new.updated_at := now();
  return new;
end $$;

drop trigger if exists daily_tasks_score on public.daily_tasks;
create trigger daily_tasks_score before insert or update on public.daily_tasks
  for each row execute function public.score_daily();

-- Günlük özet: görev puanı + seri puanı. Seri = üyenin kendi haftasında (8–14, 15–21, 22–28. gün) 7 günün hepsinde içerik + story.
create or replace function public._gunluk(p_user uuid, p_product uuid)
returns table (gorev_puani integer, seri_sayisi integer, seri_puani integer, tam_gun integer, toplam integer)
language sql stable security definer set search_path = public as $$
  with p as (select daily_start_day as s, streak_points as sp from public.products where id = p_product),
  g as (
    select d.day_no,
           bool_or(d.kind = 'icerik' and d.status = 'onaylandi') as ic,
           bool_or(d.kind = 'story' and d.status = 'onaylandi') as st,
           sum(d.points)::integer as pt
    from public.daily_tasks d where d.user_id = p_user and d.product_id = p_product
    group by d.day_no
  ),
  hafta as (
    select (g.day_no - p.s) / 7 as w from g, p where g.ic and g.st and g.day_no >= p.s
    group by 1 having count(*) = 7
  )
  select coalesce((select sum(pt) from g), 0)::integer,
         (select count(*) from hafta)::integer,
         ((select count(*) from hafta) * (select sp from p))::integer,
         (select count(*) from g where ic and st)::integer,
         (coalesce((select sum(pt) from g), 0) + (select count(*) from hafta) * (select sp from p))::integer;
$$;
revoke all on function public._gunluk(uuid, uuid) from public, anon, authenticated;

create or replace function public.gunluk_ozet(p_user uuid, p_product uuid)
returns table (gorev_puani integer, seri_sayisi integer, seri_puani integer, tam_gun integer, toplam integer)
language sql stable security definer set search_path = public as $$
  select * from public._gunluk(p_user, p_product) where p_user = auth.uid() or public.is_admin();
$$;

-- ───────────── Hizmet talepleri (sosyal medya yönetimi formu) ─────────────
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  email text,
  business text,
  service text,
  message text,
  kvkk_ok boolean not null default false,
  handled boolean not null default false,
  created_at timestamptz not null default now()
);

-- ───────────── Liderlik tablosu (herkese açık) ─────────────
-- ───────────── Ödül: 30 günde zorunlu ödevler + 180 puan (sıralamadan bağımsız) ─────────────
-- Sadece üyenin kendi başlangıcından itibaren reward_days içinde kazanılan puanlar sayılır.
create or replace function public._odul(p_user uuid, p_product uuid)
returns table (baslangic timestamptz, bitis timestamptz, puan integer, hedef integer,
               zorunlu_adet integer, zorunlu_toplam integer, hak boolean)
language sql stable security definer set search_path = public as $$
  with e as (
    select en.started_at as bas, en.started_at + make_interval(days => pr.reward_days) as son,
           pr.reward_points, pr.bonus_cap
    from public.enrollments en join public.products pr on pr.id = en.product_id
    where en.user_id = p_user and en.product_id = p_product
  ),
  odev as (
    select coalesce(sum(s.points), 0)::integer as puan,
           count(*) filter (where s.status = 'onaylandi' and a.required)::integer as zorunlu
    from public.submissions s join public.assignments a on a.id = s.assignment_id, e
    where s.user_id = p_user and a.product_id = p_product and s.created_at <= e.son
  ),
  izleme as (
    select coalesce(sum(l.points), 0)::integer as puan
    from public.lesson_progress lp join public.lessons l on l.id = lp.lesson_id
    join public.modules m on m.id = l.module_id, e
    where lp.user_id = p_user and m.product_id = p_product and lp.completed and lp.completed_at <= e.son
  ),
  bonus as (
    select coalesce(sum(b.points), 0)::integer as puan
    from public.bonuses b join public.cohorts c on c.id = b.cohort_id, e
    where b.user_id = p_user and c.product_id = p_product and b.created_at <= e.son
  ),
  gunluk as (select g.toplam as puan from public._gunluk(p_user, p_product) g),
  zt as (select count(*)::integer as n from public.assignments where product_id = p_product and required)
  select e.bas, e.son,
         odev.puan + izleme.puan + gunluk.puan + least(bonus.puan, e.bonus_cap),
         e.reward_points, odev.zorunlu, zt.n,
         odev.zorunlu >= zt.n and odev.puan + izleme.puan + gunluk.puan + least(bonus.puan, e.bonus_cap) >= e.reward_points
  from e, odev, izleme, bonus, gunluk, zt;
$$;
revoke all on function public._odul(uuid, uuid) from public, anon, authenticated;

-- Üye kendi durumunu, yönetici herkesinkini görür.
create or replace function public.odul_durumu(p_user uuid, p_product uuid)
returns table (baslangic timestamptz, bitis timestamptz, puan integer, hedef integer,
               zorunlu_adet integer, zorunlu_toplam integer, hak boolean)
language sql stable security definer set search_path = public as $$
  select * from public._odul(p_user, p_product) where p_user = auth.uid() or public.is_admin();
$$;

drop function if exists public.leaderboard(uuid);
create or replace function public.leaderboard(p_cohort uuid)
returns table (
  user_id uuid,
  display_name text,
  odev_puani integer,
  izleme_puani integer,
  bonus_puani integer,
  toplam integer,
  izleme_yuzde integer,
  odev_sayisi integer,
  zorunlu_tamam boolean,
  zorunlu_zamaninda integer,
  son_teslim timestamptz,
  hediye boolean,
  gunluk_puani integer
)
language sql stable security definer set search_path = public as $$
  with c as (
    select co.*, pr.bonus_cap from public.cohorts co join public.products pr on pr.id = co.product_id
    where co.id = p_cohort
  ),
  uyeler as (
    select e.user_id, pf.full_name, pf.show_on_leaderboard
    from public.enrollments e join c on e.cohort_id = c.id
    join public.profiles pf on pf.id = e.user_id
    where pf.role <> 'admin'
  ),
  dersler as (
    select l.id, l.points from public.lessons l join public.modules m on m.id = l.module_id
    join c on m.product_id = c.product_id
  ),
  zorunlu as (
    select a.id from public.assignments a join c on a.product_id = c.product_id where a.required
  ),
  odev as (
    select s.user_id,
           sum(s.points)::integer as puan,
           count(*) filter (where s.status = 'onaylandi')::integer as adet,
           count(*) filter (where s.status = 'onaylandi' and s.assignment_id in (select id from zorunlu))::integer as zorunlu_adet,
           count(*) filter (where s.status = 'onaylandi' and not s.is_late and s.assignment_id in (select id from zorunlu))::integer as zorunlu_zamaninda,
           max(s.created_at) as son
    from public.submissions s join c on s.cohort_id = c.id
    group by s.user_id
  ),
  izleme as (
    select lp.user_id, sum(d.points)::integer as puan, count(*)::integer as adet
    from public.lesson_progress lp join dersler d on d.id = lp.lesson_id
    where lp.completed group by lp.user_id
  ),
  bonus as (
    select b.user_id, sum(b.points)::integer as puan from public.bonuses b join c on b.cohort_id = c.id group by b.user_id
  ),
  gunluk as (
    select u.user_id, (select g.toplam from public._gunluk(u.user_id, (select product_id from c)) g) as puan from uyeler u
  )
  select
    u.user_id,
    case when not u.show_on_leaderboard or trim(u.full_name) = '' then 'Gizli katılımcı'
         when position(' ' in trim(u.full_name)) = 0 then trim(u.full_name)
         else split_part(trim(u.full_name), ' ', 1) || ' ' ||
              left(regexp_replace(trim(u.full_name), '^.*\s', ''), 1) || '.'
    end,
    coalesce(o.puan, 0),
    coalesce(i.puan, 0),
    least(coalesce(b.puan, 0), (select bonus_cap from c)),
    coalesce(o.puan, 0) + coalesce(i.puan, 0) + coalesce(g.puan, 0) + least(coalesce(b.puan, 0), (select bonus_cap from c)),
    case when (select count(*) from dersler) = 0 then 0
         else round(100.0 * coalesce(i.adet, 0) / (select count(*) from dersler))::integer end,
    coalesce(o.adet, 0),
    coalesce(o.zorunlu_adet, 0) >= (select count(*) from zorunlu),
    coalesce(o.zorunlu_zamaninda, 0),
    o.son,
    coalesce((select od.hak from public._odul(u.user_id, (select product_id from c)) od), false),
    coalesce(g.puan, 0)
  from uyeler u
  left join gunluk g on g.user_id = u.user_id
  left join odev o on o.user_id = u.user_id
  left join izleme i on i.user_id = u.user_id
  left join bonus b on b.user_id = u.user_id
  order by 6 desc, 10 desc, 11 asc nulls last;
$$;

-- ───────────── Satır düzeyi güvenlik (RLS) ─────────────
alter table public.profiles enable row level security;
alter table public.products enable row level security;
alter table public.modules enable row level security;
alter table public.lessons enable row level security;
alter table public.assignments enable row level security;
alter table public.cohorts enable row level security;
alter table public.enrollments enable row level security;
alter table public.lesson_progress enable row level security;
alter table public.submissions enable row level security;
alter table public.bonuses enable row level security;
alter table public.leads enable row level security;

-- profiller
drop policy if exists profiles_self_read on public.profiles;
create policy profiles_self_read on public.profiles for select using (id = auth.uid() or public.is_admin());
drop policy if exists profiles_self_update on public.profiles;
create policy profiles_self_update on public.profiles for update using (id = auth.uid() or public.is_admin());
drop policy if exists profiles_admin_all on public.profiles;
create policy profiles_admin_all on public.profiles for all using (public.is_admin()) with check (public.is_admin());

-- katalog: herkes okur (yayındaysa), yönetici yazar
drop policy if exists products_read on public.products;
create policy products_read on public.products for select using (is_published or public.is_admin());
drop policy if exists products_admin on public.products;
create policy products_admin on public.products for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists modules_read on public.modules;
create policy modules_read on public.modules for select using (true);
drop policy if exists modules_admin on public.modules;
create policy modules_admin on public.modules for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists lessons_read on public.lessons;
create policy lessons_read on public.lessons for select using (true);
drop policy if exists lessons_admin on public.lessons;
create policy lessons_admin on public.lessons for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists assignments_read on public.assignments;
create policy assignments_read on public.assignments for select using (true);
drop policy if exists assignments_admin on public.assignments;
create policy assignments_admin on public.assignments for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists cohorts_read on public.cohorts;
create policy cohorts_read on public.cohorts for select using (true);
drop policy if exists cohorts_admin on public.cohorts;
create policy cohorts_admin on public.cohorts for all using (public.is_admin()) with check (public.is_admin());

-- kayıtlar: üye kendi kaydını görür
drop policy if exists enrollments_read on public.enrollments;
create policy enrollments_read on public.enrollments for select using (user_id = auth.uid() or public.is_admin());
drop policy if exists enrollments_admin on public.enrollments;
create policy enrollments_admin on public.enrollments for all using (public.is_admin()) with check (public.is_admin());

-- ilerleme: üye kendi ilerlemesini okur; yazma track_progress() üzerinden
drop policy if exists progress_read on public.lesson_progress;
create policy progress_read on public.lesson_progress for select using (user_id = auth.uid() or public.is_admin());
drop policy if exists progress_admin on public.lesson_progress;
create policy progress_admin on public.lesson_progress for all using (public.is_admin()) with check (public.is_admin());

-- teslimler: üye kendi teslimini ekler/okur, reddedileni silip yeniden gönderebilir
drop policy if exists submissions_read on public.submissions;
create policy submissions_read on public.submissions for select using (user_id = auth.uid() or public.is_admin());
drop policy if exists submissions_insert on public.submissions;
create policy submissions_insert on public.submissions for insert with check (user_id = auth.uid());
drop policy if exists submissions_delete_rejected on public.submissions;
create policy submissions_delete_rejected on public.submissions for delete using ((user_id = auth.uid() and status = 'reddedildi') or public.is_admin());
drop policy if exists submissions_admin on public.submissions;
create policy submissions_admin on public.submissions for update using (public.is_admin()) with check (public.is_admin());

alter table public.daily_tasks enable row level security;
drop policy if exists daily_read on public.daily_tasks;
create policy daily_read on public.daily_tasks for select using (user_id = auth.uid() or public.is_admin());
drop policy if exists daily_insert on public.daily_tasks;
create policy daily_insert on public.daily_tasks for insert with check (user_id = auth.uid());
drop policy if exists daily_delete_rejected on public.daily_tasks;
create policy daily_delete_rejected on public.daily_tasks for delete using ((user_id = auth.uid() and status = 'reddedildi') or public.is_admin());
drop policy if exists daily_admin on public.daily_tasks;
create policy daily_admin on public.daily_tasks for update using (public.is_admin()) with check (public.is_admin());

drop policy if exists bonuses_read on public.bonuses;
create policy bonuses_read on public.bonuses for select using (user_id = auth.uid() or public.is_admin());
drop policy if exists bonuses_admin on public.bonuses;
create policy bonuses_admin on public.bonuses for all using (public.is_admin()) with check (public.is_admin());

-- talepler: herkes gönderir, sadece yönetici okur
drop policy if exists leads_insert on public.leads;
create policy leads_insert on public.leads for insert with check (true);
drop policy if exists leads_admin on public.leads;
create policy leads_admin on public.leads for all using (public.is_admin()) with check (public.is_admin());

grant execute on function public.leaderboard(uuid) to anon, authenticated;
grant execute on function public.track_progress(uuid, integer, integer, integer) to authenticated;
grant execute on function public.gunluk_ozet(uuid, uuid) to authenticated;
grant execute on function public.odul_durumu(uuid, uuid) to authenticated;

-- ───────────── Dosya depolama ─────────────
insert into storage.buckets (id, name, public) values ('videolar', 'videolar', false) on conflict (id) do nothing;
insert into storage.buckets (id, name, public) values ('odevler', 'odevler', false) on conflict (id) do nothing;

-- videolar: sadece yönetici yükler; üyeler sunucunun ürettiği süreli linkle izler
drop policy if exists videolar_admin on storage.objects;
create policy videolar_admin on storage.objects for all
  using (bucket_id = 'videolar' and public.is_admin())
  with check (bucket_id = 'videolar' and public.is_admin());

-- ödev dosyaları: üye kendi klasörüne (kullanıcı-id/...) yükler, kendi dosyasını görür
drop policy if exists odevler_insert on storage.objects;
create policy odevler_insert on storage.objects for insert to authenticated
  with check (bucket_id = 'odevler' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists odevler_read on storage.objects;
create policy odevler_read on storage.objects for select
  using (bucket_id = 'odevler' and ((storage.foldername(name))[1] = auth.uid()::text or public.is_admin()));

-- ───────────── Shopier otomatik sipariş bildirimi ─────────────
-- Ürünün Shopier ürün numarası; boşsa "Shopier ürün linki"ndeki numaradan okunur
alter table public.products add column if not exists shopier_id text;

create table if not exists public.shopier_orders (
  order_id text primary key,
  email text,
  buyer_name text,
  product_ids text[] not null default '{}',
  product_names text,
  price numeric,
  is_test boolean not null default false,
  status text not null default 'yeni',   -- yeni, acildi, erisim_eklendi, manuel, test, hata
  message text,
  user_id uuid references public.profiles(id) on delete set null,
  raw jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.shopier_orders enable row level security;
drop policy if exists shopier_orders_admin on public.shopier_orders;
create policy shopier_orders_admin on public.shopier_orders for all using (public.is_admin()) with check (public.is_admin());
