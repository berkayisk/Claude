#!/bin/bash
# RGB PDF → CMYK + yazılar eğri (Ghostscript) ve 90x130 mm net 600 dpi PNG.
set -e; O=${OUT:-ciktilar}; mkdir -p $O/pdf $O/png   # OUT=klasör, HARIC="42_ 13_" (önek) hariç tutulur
for f in kisisel/pdf_rgb/*.pdf; do
  s=$(basename "$f" .pdf); ad=${s#*_}
  for h in $HARIC; do [[ $s == $h* ]] && continue 2; done
  gs -q -dNOPAUSE -dBATCH -dSAFER -sDEVICE=pdfwrite -dNoOutputFonts -sColorConversionStrategy=CMYK -sProcessColorModel=DeviceCMYK \
     -dDEVICEWIDTHPOINTS=269.291 -dDEVICEHEIGHTPOINTS=382.677 -dFIXEDMEDIA -dPDFFitPage=false \
     -dDownsampleColorImages=false -dAutoFilterColorImages=false -dColorImageFilter=/FlateEncode \
     -sOutputFile="$O/pdf/Yaka_Karti_${ad}_95x135_CMYK_vektor.pdf" "$f"
  gs -q -dNOPAUSE -dBATCH -dSAFER -sDEVICE=png16m -r600 -dTextAlphaBits=4 -dGraphicsAlphaBits=4 -sOutputFile=/dev/stdout "$f" \
   | python3 -c "import sys,io;from PIL import Image;im=Image.open(io.BytesIO(sys.stdin.buffer.read()));w,h=im.size;c=round(2.5/25.4*600);im.crop((c,c,c+2126,c+3071)).save(sys.argv[1],dpi=(600,600))" "$O/png/Yaka_Karti_${ad}_90x130_net_600dpi.png"
  echo "$ad"
done
