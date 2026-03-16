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
killall -SIGUSR2 waybar
# Color Refresh
cat "$CACHE_DIR/sequences"

# Generate colors
wal -i "$IMG"

# Generate dunstrc with actual hex colors
cat > ~/.cache/wal/dunstrc <<EOF
[global]
frame_width = 2
corner_radius = 10
separator_height = 2
font = JetBrainsMono Nerd Font 10
format = "<b>%s</b>\n%b"

[urgency_low]
background = "$(cat ~/.cache/wal/colors | grep background | cut -d'=' -f2 | tr -d '[:space:]')"
foreground = "$(cat ~/.cache/wal/colors | grep foreground | cut -d'=' -f2 | tr -d '[:space:]')"
highlight  = "$(cat ~/.cache/wal/colors | grep color4 | cut -d'=' -f2 | tr -d '[:space:]')"
timeout = 4

[urgency_normal]
background = "$(cat ~/.cache/wal/colors | grep background | cut -d'=' -f2 | tr -d '[:space:]')"
foreground = "$(cat ~/.cache/wal/colors | grep foreground | cut -d'=' -f2 | tr -d '[:space:]')"
highlight  = "$(cat ~/.cache/wal/colors | grep color5 | cut -d'=' -f2 | tr -d '[:space:]')"
timeout = 6

[urgency_critical]
background = "$(cat ~/.cache/wal/colors | grep background | cut -d'=' -f2 | tr -d '[:space:]')"
foreground = "$(cat ~/.cache/wal/colors | grep foreground | cut -d'=' -f2 | tr -d '[:space:]')"
highlight  = "$(cat ~/.cache/wal/colors | grep color1 | cut -d'=' -f2 | tr -d '[:space:]')"
frame_color = "$(cat ~/.cache/wal/colors | grep color1 | cut -d'=' -f2 | tr -d '[:space:]')"
timeout = 0
EOF

# Symlink to config
ln -sf ~/.cache/wal/dunstrc ~/.config/dunst/dunstrc

# Restart dunst
killall dunst
dunst &

notify-send -u low -i "$FULL_PATH" "Wallpaper Updated" "$(basename "$FULL_PATH")"

# ميزة إضافية: تحديث ألوان الـ Discord أو الـ VS Code (لو بتستخدم إضافات pywal ليهم)
# pywalfox update

