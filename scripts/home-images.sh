#!/bin/sh
# Rebuilds the home page pictures in public/images/home from the studio's own
# portfolio originals: the full-size files in Sanity (project oh0jn4tt, dataset
# production) and, where the camera original is larger than the Sanity copy,
# the original in the studio's Drive folder (media/Portfolio).
# Needs ffmpeg and cwebp on the machine, and sips (macOS) for HEIC originals.
# Run from the repo root:  sh scripts/home-images.sh            (all pictures)
#                          sh scripts/home-images.sh hero-oval  (names that start so)
# Drive originals are read from $DRIVE_PORTFOLIO (the synced "media/Portfolio" folder).
#
# Picture treatment, the same words for every edit ("match the set"):
#   soft daylight, the piece held in a black glove in front of a plain wall,
#   white balance set so the wall reads as a neutral light grey.
#   Only the overall color balance and the size change. The piece is never retouched.
set -e
ONLY="$1"
OUT=public/images/home
TMP=$(mktemp -d)
CDN=https://cdn.sanity.io/images/oh0jn4tt/production
DRIVE_PORTFOLIO="${DRIVE_PORTFOLIO:-$HOME/Library/CloudStorage/GoogleDrive-salamalasali03@gmail.com/My Drive/agency-hub/clients/Al-asali Jewelry \$/media/Portfolio}"
mkdir -p "$OUT"

# name | source | width | channel gains r:g:b (1:1:1 = untouched) | optional crop | optional last filter
# source: a Sanity asset file name, or "drive:" and the path under media/Portfolio
# (a flat lay photo may be given a quarter turn so the whole piece fits a tall tile)
while IFS='|' read -r name asset width gains crop post; do
  case "$name" in ''|'#'*) continue;; esac
  case "$name" in "$ONLY"*) ;; *) continue;; esac
  case "$asset" in
    drive:*)
      orig="$DRIVE_PORTFOLIO/${asset#drive:}"
      src="$TMP/$(echo "$name" | tr -c 'A-Za-z0-9\n' '_').png"
      [ -f "$src" ] || sips -s format png "$orig" --out "$src" >/dev/null </dev/null
      ;;
    *)
      src="$TMP/$(basename "$asset")"
      [ -f "$src" ] || curl -fsS -o "$src" "$CDN/$asset" </dev/null
      ;;
  esac
  r=${gains%%:*}; rest=${gains#*:}; g=${rest%%:*}; b=${rest#*:}
  vf="colorchannelmixer=rr=$r:gg=$g:bb=$b"
  [ -n "$crop" ] && vf="crop=$crop,$vf"
  [ -n "$post" ] && vf="$vf,$post"
  vf="$vf,scale='min($width,iw)':-2:flags=lanczos"
  ffmpeg -nostdin -v error -y -i "$src" -vf "$vf" "$TMP/out.png" </dev/null
  cwebp -quiet -q 84 -m 6 -sharp_yuv "$TMP/out.png" -o "$OUT/$name-$width.webp"
  echo "$OUT/$name-$width.webp"
done <<'LIST'
# Hero: three portfolio pieces in the order the studio set, each seen from its
# real photographed sides. The oval ring uses the camera originals from Drive
# (3024 x 4032); its Sanity copies are only 1600 wide.
hero-oval-halo-1-front|drive:Engagement Rings/Oval Diamond Hidden Halo Engagement Ring Two Tone/Oval Diamond Hidden Halo Engagement Ring Two Tone 03.HEIC|3024|0.985:1.005:1.078|
hero-oval-halo-2-side|drive:Engagement Rings/Oval Diamond Hidden Halo Engagement Ring Two Tone/Oval Diamond Hidden Halo Engagement Ring Two Tone 04.HEIC|3024|0.985:1.005:1.078|
hero-oval-halo-3-through-the-band|drive:Engagement Rings/Oval Diamond Hidden Halo Engagement Ring Two Tone/Oval Diamond Hidden Halo Engagement Ring Two Tone 01.HEIC|3024|0.985:1.005:1.078|
hero-j-signet-1-top|81c90f7ae9d60fc7fa38aa6c323768bcb12f5f70-3024x4032.jpg|3024|1.043:1.04:1.054|
hero-j-signet-2-side|18a0e80f3b0e86c07b3d62d50660c42dcc15a23f-3024x4032.jpg|3024|1.043:1.04:1.054|
hero-j-signet-3-other-side|08acab69eb70294980182a0cd34cd71194279fd6-3024x4032.jpg|3024|1.043:1.04:1.054|
hero-j-signet-4-inside|dc7fa114475c9a18e1d4a71825a7bf39f5bb1b12-3024x4032.jpg|3024|1.043:1.04:1.054|
hero-wazir-khan-band-1|2046e834f594fd820d84317f8868f38ab02003ad-3024x4032.jpg|3024|1.024:1.012:1.029|
hero-wazir-khan-band-2|717b1bc5f3ef7ec471f7fea03ca9e152e71b39c3-3024x4032.jpg|3024|1.024:1.012:1.029|
hero-wazir-khan-band-3|35f2e8acf88871bf29c779b28e49c6a85e2f69f2-3024x4032.jpg|3024|1.024:1.012:1.029|
# Index: one real piece per category
index-engagement-round-solitaire-twist-pave|a67bf06faaf0da4ba323187032c3e38f2f5a32e4-3024x4032.jpg|1400|1:1:1|
index-wedding-wazir-khan-band|a2773dc93952dd675f02ca66faca830a7c91be95-2580x1935.jpg|1600|1:1:1|
index-rings-crown-of-thorns|304f3ad5280d3ba829325f73f6d8cf22fd9cee91-6000x4000.jpg|1800|1:1:1|
index-pendants-quran-verse|630a1c7f43c56bba000ba2bee153608f27d634c2-3024x4032.jpg|1400|1:1:1|
index-chains-heavy-cuban|eb22deb161173c4974c5e41a1f1bf9102ed299f3-3001x2001.jpg|1800|1:1:1|
index-earrings-cross|89a2e8d967c616753b13986acdbc7142c99d8eac-2201x3110.jpg|1400|1:1:1|
index-bracelets-cuban-clasp-close|149d3c39a45177fc8d4dab8f0b117cf554799144-3024x4032.jpg|1600|1:1:1|2000:1600:512:1135|
index-grillz-fang-top|7398c43f03f6baf497372a2fc963d9fbe874d7f0-6000x4000.jpg|1800|1:1:1|
index-setting-eternity-band|2f3147369081ca4a42955f9e33b1a2c82a7854aa-1170x2080.jpg|1170|1:1:1|
# The maker: white gloves on black
maker-pave-dome-rings|2e36af820a3e2bf9f080ec4c070d6eca744210a2-1800x2231.jpg|1600|1:1:1|
# Made in Toronto: six different pieces, each seen whole. Four are made here,
# the other two are the pictures already in public/images/portfolio.
mit-silver-cuban-chain-whole|eb22deb161173c4974c5e41a1f1bf9102ed299f3-3001x2001.jpg|1400|1:1:1||transpose=1
mit-gold-anchor-chain-ring|1089d91f80f7eb5b525cd533155d2ef28422fa08-6000x4000.jpg|1600|1:1:1|2400:3000:1740:300|
mit-gold-cuban-bracelet|149d3c39a45177fc8d4dab8f0b117cf554799144-3024x4032.jpg|1400|1:1:1||
mit-oval-halo-pave-band-ring|8b08d161b8cb82f7d2beddfa8e1f4f476f13d7d3-1789x2352.jpg|1000|1:1:1|1000:1250:412:527|
LIST
rm -rf "$TMP"
