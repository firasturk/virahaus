#!/bin/bash
# Original colours: the footage untouched, only colourless background areas darkened.
# usage: base4.sh name src start outDur speed
W=/tmp/claude-0/s/316349468148/scratchpad/reels; V=/tmp/claude-0/s/316349468148/scratchpad/media-in/virahaus/videos
BG=$(cat $W/bgmask2.txt)
ffmpeg -v error -y -ss $3 -t $(python3 -c "print($4*$5)") -i $V/$2.mov -an -filter_complex "[0:v]setpts=PTS/$5,fps=30,scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,format=yuv420p,$BG,format=yuv420p" -c:v libx264 -crf 16 -preset fast $W/base/$1.mp4
