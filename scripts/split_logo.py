#!/usr/bin/env python3
"""把透明 logo 切成：图形标识（车身+QJ）与文字（中文公司名）。
文字部分不再使用，改用 HTML 真字渲染，保证任意尺寸清晰。
"""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent / 'public' / 'images' / 'brand'
src = Image.open(ROOT / 'logo-transparent.png').convert('RGBA')
w, h = src.size

# 图形部分：上 ~0-72%；文字部分：下 ~78%-100%
mark = src.crop((0, 0, w, int(h * 0.72)))
bbox = mark.getbbox()
if bbox:
    mark = mark.crop(bbox)
mark.save(ROOT / 'logo-mark.png')
print('mark', mark.size)
