#!/bin/bash

# ... (نفس سطر الـ Rofi و الـ SWWW اللي عندك) ...

# 1. شغل Pywal (دلوقتي هيصنع ملف الـ dunstrc من التمبلت اللي عملناه فوق)
wal -q -i "$FULL_PATH"

# 2. ريستارت Dunst باستخدام الملف اللي Pywal صنعه في الكاش
killall dunst
dunst -config "$HOME/.cache/wal/dunstrc" &

# 3. الباقي زي ما هو
killall -SIGUSR2 waybar
cat "$HOME/.cache/wal/sequences"
notify-send -u low -i "$FULL_PATH" "Wallpaper Updated" "Colors Synced! 🚀"