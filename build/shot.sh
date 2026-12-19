#!/bin/bash
# usage: shot.sh url out.png [w h]
timeout 90 google-chrome --headless=new --no-sandbox --disable-gpu --hide-scrollbars --window-size=${3:-1280},${4:-920} --allow-file-access-from-files --virtual-time-budget=${5:-4000} --screenshot="$2" "$1" 2>/dev/null >/dev/null
