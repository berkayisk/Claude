#!/usr/bin/env bash
# YouTube'a doğrudan (sıkıştırmadan) resumable yükleme.
# Kullanım: araclar/youtube_yukle.sh video.mp4 bilgi.json
#   bilgi.json: {"snippet": {"title", "description", "tags", "categoryId", "defaultLanguage", "defaultAudioLanguage"},
#                "status": {"privacyStatus": "private", "selfDeclaredMadeForKids": false}}
# Yetki: www.googleapis.com için proxy'nin enjekte ettiği OAuth anahtarı (kapsam youtube.upload ya da youtube).
#   Anahtar: OAuth Playground → kapsam https://www.googleapis.com/auth/youtube → kanalın marka hesabıyla izin → access token
#   → request_credential (host www.googleapis.com). ~1 saat geçerli.
set -euo pipefail
V="${1:?video}"; B="${2:?bilgi.json}"
BOYUT=$(stat -c %s "$V")
H=$(mktemp)
curl -sS -m 60 -D "$H" -o /dev/null -X POST \
  "https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status" \
  -H "Authorization: Bearer dummy" -H "Content-Type: application/json; charset=UTF-8" \
  -H "X-Upload-Content-Type: video/mp4" -H "X-Upload-Content-Length: $BOYUT" \
  --data-binary @"$B"
URL=$(grep -i '^location:' "$H" | sed 's/^[Ll]ocation: //' | tr -d '\r')
[ -n "$URL" ] || { echo "Oturum açılamadı:"; cat "$H"; exit 1; }
echo "Yükleniyor: $V ($((BOYUT/1024/1024)) MB)"
for d in 1 2 3 4 5; do
  if [ "$d" -gt 1 ]; then
    # kaldığı yerden devam
    R=$(curl -sS -m 60 -D - -o /dev/null -X PUT "$URL" -H "Authorization: Bearer dummy" -H "Content-Range: bytes */$BOYUT" | grep -i '^range:' | sed 's/.*-//' | tr -d '\r' || true)
    BAS=$(( ${R:--1} + 1 ))
  else BAS=0; fi
  CEVAP=$(tail -c +$((BAS+1)) "$V" | curl -sS -m 3600 -X PUT "$URL" -H "Authorization: Bearer dummy" \
    -H "Content-Type: video/mp4" -H "Content-Range: bytes $BAS-$((BOYUT-1))/$BOYUT" --data-binary @- || true)
  if echo "$CEVAP" | grep -q '"id"'; then
    ID=$(echo "$CEVAP" | python3 -c 'import json,sys; print(json.load(sys.stdin)["id"])')
    echo "TAMAM https://youtu.be/$ID"; exit 0
  fi
  echo "deneme $d başarısız: $(echo "$CEVAP" | head -c 300)"; sleep $((d*10))
done
exit 1
