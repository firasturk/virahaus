#!/bin/bash
# Light grade: 20% of the full grade over the original, colourless areas (background) darkened, plant colours kept.
# usage: base3.sh name src start outDur speed wbId [preLift]
W=/tmp/claude-0/s/316349468148/scratchpad/reels; V=/tmp/claude-0/s/316349468148/scratchpad/media-in/virahaus/videos
G=$(sed 's/,noise=c0s=5:c0f=t+u//' $W/grade.txt); BG=$(cat $W/bgmask.txt); WB=$(grep "^$6 " $W/wbf.txt | cut -d' ' -f2); PRE=${7:-null}
ffmpeg -v error -y -ss $3 -t $(python3 -c "print($4*$5)") -i $V/$2.mov -an -filter_complex "[0:v]setpts=PTS/$5,fps=30,scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,format=yuv420p,$PRE,split[lo][lg];[lg]$WB,$G,format=yuv420p[lgg];[lo][lgg]blend=all_mode=normal:all_opacity=0.2,$BG,eq=contrast=1.05,vignette=angle=PI/5,noise=c0s=4:c0f=t+u,format=yuv420p" -c:v libx264 -crf 16 -preset fast $W/base/$1.mp4
