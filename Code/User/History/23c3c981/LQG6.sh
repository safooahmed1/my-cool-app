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

# تحميل المتغيرات الجديدة (color0, color1, background, etc)

# Waybar Refresh
killall -SIGUSR2 waybar

# Color Refresh for Terminals
cat "$CACHE_DIR/sequences"
cat "$HOME/.cache/wal/sequences"

# --- Dunst (الجزء اللي اتصلح) ---
killall dunst
dunst -config "$HOME/.cache/wal/dunstrc" &
# بنفتح دانسيت ونديله الألوان كـ "Arguments" عشان يغيرها فوراً
dunst \
  -nb "$background" \
  -nf "$foreground" \
  -lfr "$color2" \
  -nfr "$color2" \
  -cfr "$color1" &

# Notification (دلوقتي هيطلع بالألوان الجديدة)
notify-send -u low -i "$FULL_PATH" "Wallpaper Updated" "$(basename "$FULL_PATH")"