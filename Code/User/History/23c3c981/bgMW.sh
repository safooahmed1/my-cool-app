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

# cp ~/.cache/wal/dunstrc ~/.config/dunst/dunstrc
ln -sf ~/.cache/wal/dunstrc ~/.config/dunst/dunstrc

cp ~/.cache/wal/colors-rofi-dark.rasi ~/.config/rofi/shared/colors.rasi


# Waybar Refresh
killall -SIGUSR2 waybar

# Color Refresh
cat "$CACHE_DIR/sequences"

# Dunst
killall dunst
dunst &
# Notifcation
notify-send -u low -i "$FULL_PATH" "Wallpaper Updated" "$(basename "$FULL_PATH")"


# ميزة إضافية: تحديث ألوان الـ Discord أو الـ VS Code (لو بتستخدم إضافات pywal ليهم)
# pywalfox update

