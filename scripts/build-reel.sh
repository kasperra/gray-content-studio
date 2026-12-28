#!/bin/bash
# Cuts the home-page reel, the hover previews and the process stages out of the
# finished films in public/video. Re-run after replacing a film (higher
# resolution sources drop straight in; every crop below is relative).
#
# The films carry burnt-in captions in the lower third, so everything here takes
# a 2.39:1 slice from the top of the frame, which is caption-free.
#
# Clip order and length are mirrored in src/content/reel.ts.
set -euo pipefail
cd "$(dirname "$0")/.."
V=public/video; T=$(mktemp -d); trap 'rm -rf "$T"' EXIT
SCOPE="crop=iw:trunc(iw/2.39/2)*2:0:ih*0.012"
UP="scale=1280:536:flags=lanczos,unsharp=5:5:0.45,fps=24,setsar=1,format=yuv420p"
X="-an -c:v libx264 -preset medium -movflags +faststart"
ff() { ffmpeg -nostdin -y -v error "$@"; }

cut() { ff -ss "$3" -i "$V/$2.mp4" -vf "$SCOPE,$UP" -frames:v 48 -an -c:v libx264 -crf 10 -preset fast "$T/$1.mp4"; }
cut 0 dominion-energy 22.44 & cut 1 ll-flooring 76.86 & cut 2 hair-la-vie 48.45 &
cut 4 gigantic 29.55 & cut 5 essential-elements 18.2 & cut 6 ccwa 21.2 & cut 7 dominion-energy 52.6 &
# The Blake films are vertical, so they run three across, clear of the captions.
P="crop=iw*0.8:iw*0.8*1.2576:iw*0.1:0,scale=426:536:flags=lanczos,fps=24"
ff -ss 18.6 -t 2.2 -i $V/michael-blake.mp4 -ss 57 -t 2.2 -i $V/michael-blake.mp4 -ss 93 -t 2.2 -i $V/michael-blake.mp4 \
  -filter_complex "[0]$P[a];[1]$P[b];[2]$P[c];[a][b][c]hstack=3,pad=1280:536:1:0,setsar=1,format=yuv420p" \
  -frames:v 48 -an -c:v libx264 -crf 10 "$T/3.mp4" &
wait
for i in 0 1 2 3 4 5 6 7; do echo "file '$T/$i.mp4'"; done > "$T/list"
ff -f concat -safe 0 -i "$T/list" -c copy "$T/reel.mp4"
# A keyframe every 6 frames is what makes dragging the playhead feel immediate.
ff -i "$T/reel.mp4" $X -crf 25 -g 6 -keyint_min 6 -sc_threshold 0 $V/reel.mp4 &
ff -i "$T/reel.mp4" $X -crf 28 -g 6 -keyint_min 6 -sc_threshold 0 -vf scale=768:-2 $V/reel-sm.mp4 &
for i in 0 1 2 3 4 5 6 7; do ff -ss 1 -i "$T/$i.mp4" -vf scale=400:-2 -frames:v 1 -q:v 4 public/img/reel/clip-$i.jpg; done &
ff -i "$T/reel.mp4" -frames:v 1 -q:v 3 public/img/reel/poster.jpg &

# Hover previews: a few clean seconds per film.
pre() { ff -ss "$2" -t "$3" -i "$V/$1.mp4" -vf "$SCOPE,scale=854:-2:flags=lanczos,fps=24" $X -crf 27 $V/preview/$1.mp4; }
pre dominion-energy 22.42 2.1 & pre ll-flooring 76.88 3.3 & pre hair-la-vie 47.6 3 & pre gigantic 29.55 2.05 &
pre essential-elements 17.8 5.1 & pre ccwa 20.8 3.3 &
wait
# One more shot from the same films for each page that lists services side by
# side, so no two rows in a section show the same thing (src/content/page-media.ts).
shot() { ff -ss "$3" -t "$4" -i "$V/$2.mp4" -vf "$SCOPE,scale=854:-2:flags=lanczos,fps=24" $X -crf 27 $V/preview/$1.mp4; }
shot dominion-boat dominion-energy 18.03 1.4 & shot dominion-truck dominion-energy 46.62 1.95 &
shot ccwa-walk ccwa 26.4 3.8 & shot ccwa-interview ccwa 45.42 1.85 & shot ccwa-meeting ccwa 47.42 2.3 & shot ccwa-training ccwa 59.3 2.9 &
wait
shot ll-home ll-flooring 95 3.7 & shot hair-product hair-la-vie 54.7 1.9 & shot gigantic-portrait gigantic 14 3 &
shot essential-pouch essential-elements 20.98 1.6 & shot essential-lab essential-elements 22.75 4.1 & shot 1md-hikers 1md-nutrition 40.48 1.85 &
wait
ff -ss 101.4 -t 4 -i $V/michael-blake.mp4 -vf "crop=iw:iw:0:0,scale=480:-2,fps=24" $X -crf 27 $V/preview/blake-street.mp4 &
# Vertical film: top slice only. 1MD: the one run with no stock watermark or title.
ff -ss 18.5 -t 5 -i $V/michael-blake.mp4 -vf "crop=iw:iw:0:0,scale=480:-2,fps=24" $X -crf 27 $V/preview/michael-blake.mp4 &
ff -ss 30.05 -t 1.2 -i $V/1md-nutrition.mp4 -vf "crop=iw*0.94:ih*0.66:iw*0.03:0,scale=854:-2:flags=lanczos,setpts=1.8*PTS,fps=24" $X -crf 27 $V/preview/1md-nutrition.mp4 &

# Motion graphics example for the services list: the title run in the Essential film.
ff -ss 27.05 -t 4.8 -i $V/essential-elements.mp4 -vf "scale=854:-2:flags=lanczos,fps=24" $X -crf 27 $V/preview/motion.mp4 &

# /process: one shot, shown at each stage. Everything before "graded" is derived.
S="-ss 53.4 -i $V/dominion-energy.mp4"; H="$SCOPE,scale=1280:536:flags=lanczos"; D=public/img/process
ff $S -vf "$H,unsharp=5:5:0.45" -frames:v 1 -q:v 3 $D/graded.jpg &
ff $S -vf "$H,eq=saturation=0.32:contrast=0.55:brightness=0.09:gamma=1.15" -frames:v 1 -q:v 3 $D/flat.jpg &
ff $S -filter_complex "$H,format=gray,split[a][b];[b]negate,gblur=sigma=16[c];[a][c]blend=all_mode=dodge,lutyuv=y='22+214*pow(val/255,5)'" -frames:v 1 -q:v 3 $D/sketch.jpg &
ff $S -vf "$H,format=gray,gblur=sigma=5,eq=contrast=1.35,lutyuv=y='trunc(val/52)*46+14',gblur=sigma=1.2" -frames:v 1 -q:v 4 $D/blocking.jpg &
ff -ss 52.6 -t 2.1 -i $V/dominion-energy.mp4 -vf "$H,fps=24" $X -crf 25 $V/process-shot.mp4 &
wait
# First frames, so a preview has something to show before it loads.
for f in $V/preview/*.mp4 $V/process-shot.mp4; do ff -ss 0.5 -i "$f" -frames:v 1 -q:v 4 "public/img/reel/$(basename "$f" .mp4).jpg"; done
ls -la $V/reel*.mp4 $V/preview $V/process-shot.mp4 public/img/reel $D
