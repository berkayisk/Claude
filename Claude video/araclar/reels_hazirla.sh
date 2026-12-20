#!/bin/bash
# Yeni container'da Reels projesinin git'e girmeyen dosyalarını tamamlar (fontlar, müzik, eksik sfx) ve Python paketlerini kurar.
# Kullanım (Claude video kökünden): ./araclar/reels_hazirla.sh projeler/<proje>
set -e; P=${1:?proje klasoru}
mkdir -p "$P/girdiler/fonts" "$P/audio/muzik" "$P/audio/sfx"
for w in SemiBold Bold ExtraBold Black; do f="$P/girdiler/fonts/Poppins-$w.ttf"
  [ -s "$f" ] || curl -sfL -o "$f" "https://raw.githubusercontent.com/google/fonts/main/ofl/poppins/Poppins-$w.ttf"; done
[ -s "$P/audio/muzik/mk-721.mp3" ] || curl -sfL -o "$P/audio/muzik/mk-721.mp3" https://assets.mixkit.co/music/721/721.mp3
[ -s "$P/audio/sfx/whoosh.wav" ] || cp projeler/2026-12-02_g02-chewy/audio/sfx/whoosh.wav "$P/audio/sfx/"
mkdir -p ~/.local/share/fonts && cp "$P"/girdiler/fonts/*.ttf ~/.local/share/fonts/ && fc-cache -f >/dev/null 2>&1  # Chromium Poppins'i sistem fontu olarak da görsün
python3 -c "import torch, transformers, faster_whisper, pyloudnorm" 2>/dev/null || pip install -q torch torchaudio transformers faster-whisper pyloudnorm
export HF_HUB_DISABLE_XET=1; python3 -c "from faster_whisper import WhisperModel as W; W('mobiuslabsgmbh/faster-whisper-large-v3-turbo', device='cpu', compute_type='int8')" >/dev/null 2>&1 || true
echo "hazir: $P  (HF modelleri için HF_HUB_DISABLE_XET=1 kullan)"
