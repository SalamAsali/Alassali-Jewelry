#!/bin/sh
# Rebuilds the home page pictures in public/images/home from the studio's own
# portfolio originals in Sanity (project oh0jn4tt, dataset production).
# Needs ffmpeg and cwebp on the machine. Run from the repo root: sh scripts/home-images.sh
#
# Picture treatment, the same words for every edit ("match the set"):
#   soft daylight, the piece held in a black glove in front of a plain wall,
#   white balance set so the wall reads as a neutral light grey.
#   Only the overall color balance and the size change. The piece is never retouched.
set -e
OUT=public/images/home
TMP=$(mktemp -d)
CDN=https://cdn.sanity.io/images/oh0jn4tt/production
mkdir -p "$OUT"

# name | Sanity asset file | width | channel gains r:g:b (1:1:1 = untouched) | optional crop
while IFS='|' read -r name asset width gains crop; do
  case "$name" in ''|'#'*) continue;; esac
  src="$TMP/$(basename "$asset")"
  [ -f "$src" ] || curl -fsS -o "$src" "$CDN/$asset" </dev/null
  r=${gains%%:*}; rest=${gains#*:}; g=${rest%%:*}; b=${rest#*:}
  vf="colorchannelmixer=rr=$r:gg=$g:bb=$b"
  [ -n "$crop" ] && vf="crop=$crop,$vf"
  vf="$vf,scale='min($width,iw)':-2:flags=lanczos"
  ffmpeg -nostdin -v error -y -i "$src" -vf "$vf" "$TMP/out.png" </dev/null
  cwebp -quiet -q 84 -m 6 -sharp_yuv "$TMP/out.png" -o "$OUT/$name-$width.webp"
  echo "$OUT/$name-$width.webp"
done <<'LIST'
# Hero: three pieces, each seen from its real photographed sides
hero-oval-halo-1-front|cd5550a3d913d5a9e894386e86af73656abb91d2-1600x2133.jpg|1600|0.98:1.0:1.075|
hero-oval-halo-2-three-quarter|307d4807126aa16cee89e738152ff5f4f580ac10-1600x2132.jpg|1600|0.98:1.0:1.075|
hero-oval-halo-3-profile|c8a72148b85b0b6680356bdc7be8fc5b4d93dbdc-1600x2133.jpg|1600|0.98:1.0:1.075|
hero-oval-halo-4-through-the-band|7b2872b6d1ab0d0c24fe60ee8a34f6ae4fba58ab-1600x2133.jpg|1600|0.98:1.0:1.075|
hero-j-signet-1-top|81c90f7ae9d60fc7fa38aa6c323768bcb12f5f70-3024x4032.jpg|2000|1.043:1.04:1.054|
hero-j-signet-2-side|18a0e80f3b0e86c07b3d62d50660c42dcc15a23f-3024x4032.jpg|2000|1.043:1.04:1.054|
hero-j-signet-3-other-side|08acab69eb70294980182a0cd34cd71194279fd6-3024x4032.jpg|2000|1.043:1.04:1.054|
hero-j-signet-4-inside|dc7fa114475c9a18e1d4a71825a7bf39f5bb1b12-3024x4032.jpg|2000|1.043:1.04:1.054|
hero-wazir-khan-band-1|2046e834f594fd820d84317f8868f38ab02003ad-3024x4032.jpg|2000|1.024:1.012:1.029|
hero-wazir-khan-band-2|717b1bc5f3ef7ec471f7fea03ca9e152e71b39c3-3024x4032.jpg|2000|1.024:1.012:1.029|
hero-wazir-khan-band-3|35f2e8acf88871bf29c779b28e49c6a85e2f69f2-3024x4032.jpg|2000|1.024:1.012:1.029|
# Index: one real piece per category
index-engagement-round-solitaire-twist-pave|a67bf06faaf0da4ba323187032c3e38f2f5a32e4-3024x4032.jpg|1400|1:1:1|
index-wedding-wazir-khan-band|a2773dc93952dd675f02ca66faca830a7c91be95-2580x1935.jpg|1600|1:1:1|
index-rings-crown-of-thorns|304f3ad5280d3ba829325f73f6d8cf22fd9cee91-6000x4000.jpg|1800|1:1:1|
index-pendants-quran-verse|630a1c7f43c56bba000ba2bee153608f27d634c2-3024x4032.jpg|1400|1:1:1|
index-chains-heavy-cuban|eb22deb161173c4974c5e41a1f1bf9102ed299f3-3001x2001.jpg|1800|1:1:1|
index-earrings-cross|89a2e8d967c616753b13986acdbc7142c99d8eac-2201x3110.jpg|1400|1:1:1|
index-bracelets-cuban-pave-clasp|149d3c39a45177fc8d4dab8f0b117cf554799144-3024x4032.jpg|1400|1:1:1|
index-grillz-fang-top|7398c43f03f6baf497372a2fc963d9fbe874d7f0-6000x4000.jpg|1800|1:1:1|
index-setting-eternity-band|2f3147369081ca4a42955f9e33b1a2c82a7854aa-1170x2080.jpg|1170|1:1:1|
# The maker: white gloves on black
maker-pave-dome-rings|2e36af820a3e2bf9f080ec4c070d6eca744210a2-1800x2231.jpg|1600|1:1:1|
# Made in Toronto: two more real chains beside the four pictures already in public/images/portfolio
mit-silver-cuban-detail|eb22deb161173c4974c5e41a1f1bf9102ed299f3-3001x2001.jpg|1200|1:1:1|iw*0.46:ih*0.62:iw*0.50:ih*0.20
mit-gold-cuban-links|93fe3c29d3c8bf98b0ff3620d9297f66232f04cb-702x885.jpg|702|1:1:1|
LIST
rm -rf "$TMP"
