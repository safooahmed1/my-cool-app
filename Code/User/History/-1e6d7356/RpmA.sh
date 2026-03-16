#!/usr/bin/env bash

dir="$HOME/.config/rofi"
theme='style2'

## Run
rofi \
    -show emoji \
    -theme ${dir}/${theme}.rasi
