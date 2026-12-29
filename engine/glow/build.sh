#!/bin/bash
# usage: bash build.sh <scene> <output.mp4>   (sound must already exist: python3 mix_set.py <scene>)
set -e
n=$1; o=$2; D=23.6; mkdir -p audio frames
[ -f audio/$n.wav ] || { echo "no sound for $n"; exit 1; }
node render.mjs $n all $D | grep ERR && { echo "scene error in $n"; exit 1; }
[ "$(ls frames/$n | wc -l)" = 708 ] || { echo "missing frames in $n"; exit 1; }
ffmpeg -v error -y -framerate 30 -i frames/$n/%05d.jpg -i audio/$n.wav -c:v libx264 -crf 19 -preset slow -pix_fmt yuv420p -c:a aac -b:a 160k -t $D -movflags +faststart "$o"
ffmpeg -v error -y -i "$o" -vf "select='not(mod(n,39))',scale=300:-1,tile=9x2" -frames:v 1 sheet_$n.jpg
rm -rf frames/$n
echo "built $n $(stat -c %s "$o") bytes"
