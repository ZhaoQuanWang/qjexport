#!/usr/bin/env python3
"""把 logo 的浅灰白底抠成透明，保留蓝色标识与深色中文文字，边缘做羽化。

判断依据：背景为浅灰白（亮度高、饱和度极低 spread<=~15），
前景为蓝色线条（spread 85+）与深蓝文字（spread 44、亮度低）。
"""
from pathlib import Path
from PIL import Image

SRC = Path(r'C:/Users/Administrator/Documents/xwechat_files/wxid_unizlyl8occi12_3513/temp/RWTemp/2026-11/9e20f478899dc29eb19741386f9343c8/f91604f058f9b96cff2bae27754f797b.png')
OUT_DIR = Path(__file__).resolve().parent.parent / 'public' / 'images' / 'brand'


def clamp(v: float) -> int:
    return int(max(0.0, min(1.0, v)) * 255)


def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    im = Image.open(SRC).convert('RGBA')
    px = im.load()
    w, h = im.size

    for y in range(h):
        for x in range(w):
            r, g, b, _ = px[x, y]
            lum = (r + g + b) / 3
            spread = max(r, g, b) - min(r, g, b)

            # 背景：亮且几乎无彩色。spread 越小、lum 越高越可能是背景
            if lum > 205 and spread < 16:
                new_a = 0
            elif lum > 200 and spread < 28:
                # 羽化过渡带
                t = min((28 - spread) / 12.0, (lum - 200) / 5.0)
                new_a = int(255 * (1.0 - max(0.0, min(1.0, t))))
            else:
                new_a = 255
            px[x, y] = (r, g, b, new_a)

    bbox = im.getbbox()
    if bbox:
        im = im.crop(bbox)
    im = im.resize((im.width * 2, im.height * 2), Image.LANCZOS)
    out = OUT_DIR / 'logo-transparent.png'
    im.save(out)
    a = im.getchannel('A').histogram()
    total = im.width * im.height
    print(f'Saved {out} size={im.size} transparent={a[0]/total:.1%} opaque={a[255]/total:.1%}')


if __name__ == '__main__':
    main()
