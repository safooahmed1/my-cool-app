#!/bin/bash

# 1. هات الألوان من Pywal
# لازم نـ source للملف ده عشان المتغيرات تبقى متاحة للسكريبت
source "$HOME/.cache/wal/colors.sh"

# 2. ابعت الألوان للـ Dunst باستخدام أمر dunstctl (لو متاح) أو ريستارت نظيف
# هنا هنستخدم الطريقة اللي بتغير الألوان "على الطاير" 
killall dunst

# تشغيل dunst مع تمرير الألوان كمتغيرات في الأمر نفسه
dunst \
    -lb "$background" \
    -lf "$foreground" \
    -lfr "$color2" \
    -nb "$background" \
    -nf "$foreground" \
    -nfr "$color2" \
    -cb "$background" \
    -cf "$color1" \
    -cfr "$color1" &

# 3. روق على الـ Waybar والـ Terminal
killall -SIGUSR2 waybar
cat "$HOME/.cache/wal/sequences"

notify-send "Done!" "Colors injected successfully 🛠️"