#!/bin/sh
# Rebuilds the home page pictures in public/images/home from the studio's own
# photos: the camera originals in the studio's Drive media folder, and for two
# pictures the full-size files in the portfolio in Sanity (project oh0jn4tt,
# dataset production). The Drive folder is only read. Nothing is written there.
#
# Needs ffmpeg and cwebp on the machine, and sips (macOS) for HEIC originals.
# Run from the repo root:  sh scripts/home-images.sh            (all pictures)
#                          sh scripts/home-images.sh hero-curb  (names that start so)
# Drive originals are read from $DRIVE_MEDIA: the synced folder
# "Al-Assali Jewelry Studio/Media" (it holds "Portfolio" and "All images (general)").
#
# Only the size and the crop change. No photo is retouched. The two older
# sets (oval ring, Wazir Khan band) also keep their overall white balance
# setting from the first round, so their wall reads as a neutral grey.
# The crops below are the studio's own instructions of 26 Dec 2026:
#   - wedding band: start 30.4% from the left and 6.6% from the top, keep 64% x 64%
#   - round stone grillz: the piece on its mold only, the garden cropped out
#   - "J" signet ring: the front only. Its sides may show a client's name, so
#     the uncropped photo must never be published.
set -e
ONLY="$1"
OUT=public/images/home
TMP=$(mktemp -d)
CDN=https://cdn.sanity.io/images/oh0jn4tt/production
DRIVE_MEDIA="${DRIVE_MEDIA:-$HOME/Library/CloudStorage/GoogleDrive-salamalasali03@gmail.com/Shared drives/Dreams Agency/Dreams Internal/Internal Branding/Al-Assali Jewelry Studio/Media}"
mkdir -p "$OUT"

# output name (ends in the picture's pixel size) | source | ffmpeg filter (crop in pixels of the upright photo, then scale) | webp quality
# source: "drive:" and the path under the Media folder, or a Sanity asset file name
while IFS='|' read -r name asset vf q; do
  case "$name" in ''|'#'*) continue;; esac
  case "$name" in "$ONLY"*) ;; *) continue;; esac
  case "$asset" in
    drive:*)
      src="$TMP/$(echo "$name" | tr -c 'A-Za-z0-9\n' '_').png"
      [ -f "$src" ] || sips -s format png "$DRIVE_MEDIA/${asset#drive:}" --out "$src" >/dev/null </dev/null
      ;;
    *)
      src="$TMP/$(basename "$asset")"
      [ -f "$src" ] || curl -fsS -o "$src" "$CDN/$asset" </dev/null
      ;;
  esac
  ffmpeg -nostdin -v error -y -i "$src" -vf "$vf" "$TMP/out.png" </dev/null
  cwebp -quiet -q "${q:-84}" -m 6 -sharp_yuv "$TMP/out.png" -o "$OUT/$name.webp"
  echo "$OUT/$name.webp"
done <<'LIST'
# The opening piece: Al-Asali Curb Link Band Ring, four photos, 6000 x 4000 originals
hero-curb-link-band-ring-1-3840x2560|drive:All images (general)/Rings/IMG_4374.JPG|scale=3840:-2:flags=lanczos|86
hero-curb-link-band-ring-2-3840x2560|drive:All images (general)/Rings/IMG_4355.JPG|scale=3840:-2:flags=lanczos|86
hero-curb-link-band-ring-3-3840x2560|drive:All images (general)/Rings/IMG_4378.JPG|scale=3840:-2:flags=lanczos|86
hero-curb-link-band-ring-4-3840x2560|drive:All images (general)/Rings/IMG_4339.JPG|scale=3840:-2:flags=lanczos|86
# Second piece: the oval ring's camera originals (3024 x 4032), white balance set so the wall reads neutral
hero-oval-halo-1-front-3024|drive:Portfolio/Engagement Rings/Oval Diamond Hidden Halo Engagement Ring Two Tone/Oval Diamond Hidden Halo Engagement Ring Two Tone 03.HEIC|colorchannelmixer=rr=0.985:gg=1.005:bb=1.078|84
hero-oval-halo-2-side-3024|drive:Portfolio/Engagement Rings/Oval Diamond Hidden Halo Engagement Ring Two Tone/Oval Diamond Hidden Halo Engagement Ring Two Tone 04.HEIC|colorchannelmixer=rr=0.985:gg=1.005:bb=1.078|84
hero-oval-halo-3-through-the-band-3024|drive:Portfolio/Engagement Rings/Oval Diamond Hidden Halo Engagement Ring Two Tone/Oval Diamond Hidden Halo Engagement Ring Two Tone 01.HEIC|colorchannelmixer=rr=0.985:gg=1.005:bb=1.078|84
# Third piece: the Wazir Khan band, from the portfolio in Sanity (3024 x 4032)
hero-wazir-khan-band-1-3024|2046e834f594fd820d84317f8868f38ab02003ad-3024x4032.jpg|colorchannelmixer=rr=1.024:gg=1.012:bb=1.029|84
hero-wazir-khan-band-2-3024|717b1bc5f3ef7ec471f7fea03ca9e152e71b39c3-3024x4032.jpg|colorchannelmixer=rr=1.024:gg=1.012:bb=1.029|84
hero-wazir-khan-band-3-3024|35f2e8acf88871bf29c779b28e49c6a85e2f69f2-3024x4032.jpg|colorchannelmixer=rr=1.024:gg=1.012:bb=1.029|84
# Made in Toronto: six different pieces
mit-twist-pave-ring-1600x2000|drive:All images (general)/IMG_7871.HEIC|crop=2180:2725:300:620,scale=1600:2000:flags=lanczos|84
mit-lion-tiger-signet-1500x1875|drive:All images (general)/IMG_5380.HEIC|crop=1875:2344:575:725,scale=1500:1875:flags=lanczos|84
mit-heavy-cuban-chain-1600x2000|drive:Portfolio/Chains/Sterling Silver Heavy Cuban Link Chain/Sterling Silver Heavy Cuban Link Chain 01.HEIC|crop=3024:3780:0:150,scale=1600:2000:flags=lanczos|84
mit-quran-verse-pendant-1600x2000|drive:Portfolio/Pendants/18K Gold Quran Verse Pendant/18K Gold Quran Verse Pendant 01.heic|crop=2420:3025:60:500,scale=1600:2000:flags=lanczos|84
mit-gold-cuban-bracelet-1600x2000|drive:Portfolio/Bracelets/Custom Al-Asali Gold Cuban Link Bracelet with Pave Diamond Clasp/Custom Al-Asali Gold Cuban Link Bracelet with Pave Diamond Clasp 01.HEIC|crop=2000:2500:480:890,scale=1600:2000:flags=lanczos|84
mit-round-stone-grillz-2356x1600|drive:All images (general)/IMG_4461.HEIC|crop=2356:1600:600:1942|84
# One piece per category
index-engagement-triple-round-stone-1800x2400|drive:All images (general)/IMG_4778.HEIC|scale=1800:2400:flags=lanczos|84
index-wedding-wazir-khan-band-2580x1935|drive:All images (general)/IMG_2688.HEIC|crop=2580:1935:1226:200|84
index-rings-butterfly-wrap-2400x1600|drive:Portfolio/Rings/Gold Butterfly Wrap Ring/Gold Butterfly Wrap Ring 01.JPG|crop=3600:2400:1050:820,scale=2400:1600:flags=lanczos|84
index-pendants-m-initial-1864x1881|drive:Portfolio/Pendants/Custom "M" Initial Pendant/Custom "M" Initial Pendant 01.HEIC|null|84
index-chains-curb-link-1800x2400|drive:All images (general)/IMG_1124.HEIC|scale=1800:2400:flags=lanczos|84
index-bracelets-gold-cuban-2000x1500|drive:Portfolio/Bracelets/Custom Al-Asali Gold Cuban Link Bracelet with Pave Diamond Clasp/Custom Al-Asali Gold Cuban Link Bracelet with Pave Diamond Clasp 01.HEIC|crop=3024:2268:0:1000,scale=2000:1500:flags=lanczos|84
index-grillz-faceted-bottom-2400x1600|drive:Portfolio/Grillz/Custom Yellow Gold Faceted Bottom Grillz/Custom Yellow Gold Faceted Bottom Grillz 01.HEIC|crop=3024:2016:0:780,scale=2400:1600:flags=lanczos|84
# FRONT ONLY. Never widen this crop: the ring's sides may show a client's name.
index-setting-j-signet-front-460x760|drive:All images (general)/Rings/Iced-Out Pave J Signet Ring/iced-out-pave-j-signet-ring-01.HEIC|crop=460:760:1183:1330|88
# Kept from the earlier round until approved photos exist: earrings and the founder section
index-earrings-cross-1400|89a2e8d967c616753b13986acdbc7142c99d8eac-2201x3110.jpg|scale=1400:-2:flags=lanczos|84
maker-pave-dome-rings-1600|2e36af820a3e2bf9f080ec4c070d6eca744210a2-1800x2231.jpg|scale=1600:-2:flags=lanczos|84
LIST
rm -rf "$TMP"
