#!/bin/sh
# encode.sh [crf] -> film/out/ep19_balancerock.mp4 (H.264 medium 60 fps + AAC 160k, faststart)
cd "$(dirname "$0")/../film/out"; export SANDBOX_FFMPEG_VERYFAST_FOR_NAMED_PRESET=0
ffmpeg -v error -stats -y -i video.mp4 -i music.wav -map 0:v -map 1:a -c:v libx264 -preset medium -crf ${1:-29} -pix_fmt yuv420p -r 60 -c:a aac -b:a 160k -movflags +faststart -shortest .tmp_final.mp4 && mv .tmp_final.mp4 ep19_balancerock.mp4 && echo ENCODED
