#!/bin/bash

# الإعدادات
WALL_DIR="$HOME/Pictures/Wallpaper"
CACHE_DIR="$HOME/.cache/wal"

# 1. اختيار الصورة (الـ Rofi اللي عملناه قبل كدا)
CHOICE=$(ls "$WALL_DIR" | rofi -dmenu -i -p "󰸉 Select Wallpaper")
[ -z "$CHOICE" ] && exit 1
FULL_PATH="$WALL_DIR/$CHOICE"

# 2. تغيير الخلفية بـ swww
swww img "$FULL_PATH" --transition-type grow --transition-pos center --transition-step 90

# 3. توليد الألوان بـ Pywal
wal -q -i "$FULL_PATH"

# 4. الربط مع Dunst (هنا الحل)
# بنستخدم أداة اسمها wal-dunst عشان نبعت الألوان فوراً
if command -v wal-dunst >/dev/null; then
    wal-dunst
else
    # لو مش عندك، بنعمل ريستارت يدوي
    killall dunst
    dunst -conf "$HOME/.config/dunst/dunstrc" &
fi

# 5. ريفريش لكل حاجة تانية
killall -SIGUSR2 waybar
cat "$CACHE_DIR/sequences"

# 6. إشعار التجربة
notify-send -u low -i "$FULL_PATH" "Wallpaper Updated" "Colors Synced Successfully! 🚀"