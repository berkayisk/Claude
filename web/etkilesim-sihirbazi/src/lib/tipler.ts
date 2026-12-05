export type UrunTuru = "merdiven" | "paket" | "atolye" | "icerik" | "hizmet";

export type Urun = {
  id: string;
  slug: string;
  kind: UrunTuru;
  category: string | null;
  title: string;
  tagline: string;
  description: string;
  bullets: string[];
  price: number | null;
  old_price: number | null;
  price_note: string | null;
  payment_url: string | null;
  shopier_id?: string | null;
  level: number | null;
  has_league: boolean;
  daily_start_day?: number;
  daily_days?: number;
  daily_content_points?: number;
  daily_story_points?: number;
  streak_points?: number;
  bonus_cap: number;
  half_points_when_late: boolean;
  is_published: boolean;
  sort: number;
};

export type Ders = {
  id: string;
  module_id: string;
  code: string | null;
  title: string;
  summary: string;
  video_path: string | null;
  duration_sec: number;
  points: number;
  sort: number;
};

export type Modul = { id: string; product_id: string; title: string; sort: number; lessons: Ders[] };

export type Odev = {
  id: string;
  product_id: string;
  module_id: string | null;
  code: string;
  title: string;
  description: string;
  proof_hint: string;
  proof_kind: "link" | "dosya" | "metin" | "herhangi";
  points: number;
  required: boolean;
  due_week: number;
  sort: number;
};

export type Donem = {
  id: string;
  product_id: string;
  name: string;
  starts_on: string;
  weeks: number;
  is_active: boolean;
};

export type Teslim = {
  id: string;
  user_id: string;
  assignment_id: string;
  cohort_id: string | null;
  link: string | null;
  file_path: string | null;
  note: string | null;
  status: "onaylandi" | "reddedildi";
  points: number;
  is_late: boolean;
  admin_note: string | null;
  created_at: string;
};

export type Profil = {
  id: string;
  email: string | null;
  full_name: string;
  phone: string | null;
  instagram: string | null;
  role: "uye" | "admin";
  show_on_leaderboard: boolean;
  created_at: string;
};

export type LigSatiri = {
  user_id: string;
  display_name: string;
  odev_puani: number;
  izleme_puani: number;
  bonus_puani: number;
  toplam: number;
  izleme_yuzde: number;
  odev_sayisi: number;
  zorunlu_tamam: boolean;
  zorunlu_zamaninda: number;
  son_teslim: string | null;
  hediye: boolean;
  gunluk_puani: number;
};

export type OdulDurumu = {
  baslangic: string;
  bitis: string;
  puan: number;
  hedef: number;
  zorunlu_adet: number;
  zorunlu_toplam: number;
  hak: boolean;
};

export type GunlukGorev = {
  id: string;
  product_id: string;
  day: string;
  day_no: number;
  kind: "icerik" | "story";
  link: string | null;
  file_path: string | null;
  status: "onaylandi" | "reddedildi";
  points: number;
  admin_note: string | null;
};

export type GunlukOzet = { gorev_puani: number; seri_sayisi: number; seri_puani: number; tam_gun: number; toplam: number };
