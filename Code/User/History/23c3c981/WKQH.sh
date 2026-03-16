#!/bin/bash

WALL_DIR="$HOME/Pictures/Wallpaper"
CACHE_DIR="$HOME/.cache/wal"
ROFI_DIR="$HOME/.config/rofi/"
ROFI_THEME='style-1'

# Sww
pgrep -x swww-daemon > /dev/null || swww-daemon &

# Rofi
CHOICE=$(ls "$WALL_DIR" | rofi \
  -dmenu -i -p "󰸉 Select Wallpaper" \
  -theme ${ROFI_DIR}/${ROFI_THEME}.rasi \
  -hover-select \
  -me-select-entry '' \
  -me-accept-entry MousePrimary
)

if [ -z "$CHOICE" ]; then
  exit 1
fi

FULL_PATH="$WALL_DIR/$CHOICE"

# A Facking Animation
swww img "$FULL_PATH" \
  --transition-type grow \
  --transition-pos center \
  --transition-duration 1 \
  --transition-step 90 \
  --transition-fps 60

# Pywal (بيطلع الألوان في ملف colors.sh)
wal -q -i "$FULL_PATH"

# 2. ريستارت Dunst ونخليه يقرأ الملف المصبوغ "يدوياً"
killall dunst
dunst -config "$HOME/.cache/wal/dunstrc" & 

# 3. الباقي
killall -SIGUSR2 waybar
cat "$HOME/.cache/wal/sequences"

# 4. التنبيه
notify-send -u low -i "$FULL_PATH" "Wallpaper Updated" "Colors Synced! 🚀"