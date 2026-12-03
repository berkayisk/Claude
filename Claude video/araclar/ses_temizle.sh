#!/usr/bin/env bash
# Konuşma sesi temizliği (ders / talking-head): Demucs vokal ayırma + temizlik zinciri.
# Kullanım: araclar/ses_temizle.sh girdi.wav cikti.wav   (girdi: videodan çıkarılmış 44.1 kHz ses)
set -e
G="$1"; C="$2"; D="$(dirname "$C")/demucs"
AD="$(basename "${G%.*}")"
[ -f "$D/htdemucs_ft/$AD/vocals.wav" ] || demucs -n htdemucs_ft --two-stems=vocals -o "$D" "$G"
ffmpeg -v error -y -i "$D/htdemucs_ft/$AD/vocals.wav" -af \
"highpass=f=80,afftdn=nf=-32:nr=8,agate=threshold=0.006:ratio=1.8:attack=5:release=150,\
acompressor=threshold=-22dB:ratio=2.8:attack=8:release=140:makeup=2.5,\
equalizer=f=220:t=q:w=1:g=-1.5,equalizer=f=3600:t=q:w=1.3:g=2,alimiter=limit=0.9" -ar 44100 "$C"
echo "temiz ses: $C"
