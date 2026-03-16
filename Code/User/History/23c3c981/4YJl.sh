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

# Pywal
wal -q -i "$FULL_PATH"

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

# ميزة إضافية: تحديث ألوان الـ Discord أو الـ VS Code (لو بتستخدم إضافات pywal ليهم)
# pywalfox update

