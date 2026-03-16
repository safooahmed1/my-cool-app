#!/bin/bash

# 1. اختيار الصورة (الـ Rofi بتاعنا)
WALL_DIR="$HOME/Pictures/Wallpaper"
CHOICE=$(ls "$WALL_DIR" | rofi -dmenu -i -p "󰸉 Select Wallpaper")
[ -z "$CHOICE" ] && exit 1
FULL_PATH="$WALL_DIR/$CHOICE"

# 2. تغيير الخلفية بـ swww
swww img "$FULL_PATH" --transition-type grow --transition-pos center --transition-step 90

# 3. تشغيل Pywal عشان يطلع الألوان
wal -q -i "$FULL_PATH"

# 4. سحب الألوان الجديدة عشان نستخدمها (Source)
source "$HOME/.cache/wal/colors.sh"

# 5. ريستارت للدانسيت بالألوان الجديدة (هنا الخلاصة)
killall dunst
dunst \
    -nb "$background" \
    -nf "$foreground" \
    -lfr "$color2" \
    -nfr "$color2" \
    -cfr "$color1" &

# 6. ريفريش Waybar و Kitty
killall -SIGUSR2 waybar
cat "$HOME/.cache/wal/sequences"

# 7. إشعار النصر
notify-send -i "$FULL_PATH" "Wallpaper Updated" "Colors Synced!"