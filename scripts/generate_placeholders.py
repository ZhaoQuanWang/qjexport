#!/usr/bin/env python3
"""生成黑金风格的 SVG 占位图。

后期替换真实图片时：
  1. 把真实图片放进 public/images/ 对应目录；
  2. 保持文件名一致（后缀改成 .jpg/.png 也可以，只要在 src/data/site.ts 里同步改后缀）；
  3. 或者直接用真实图片覆盖同名文件（推荐用同名同后缀，最省事）。
"""
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent / "public" / "images"

# (相对路径, 宽, 高, 主标题, 副标题, 图形类型)
IMAGES = [
    ("hero/hero-01.svg",        1600, 700, "汽车出口", "首屏主视觉 · 请替换", "sedan"),
    ("hero/hero-02.svg",        1600, 700, "全球交付", "首屏轮播图 2 · 请替换", "suv"),
    ("company/company-01.svg",   900, 600, "公司展厅", "公司介绍配图 · 请替换", "building"),
    ("company/company-02.svg",   900, 600, "检测中心", "公司介绍配图 · 请替换", "check"),

    ("cars/new/new-01.svg",     800, 540, "新车 01", "车辆图片 · 请替换", "sedan"),
    ("cars/new/new-02.svg",     800, 540, "新车 02", "车辆图片 · 请替换", "suv"),
    ("cars/new/new-03.svg",     800, 540, "新车 03", "车辆图片 · 请替换", "sedan"),
    ("cars/new/new-04.svg",     800, 540, "新车 04", "车辆图片 · 请替换", "suv"),

    ("cars/used/used-01.svg",   800, 540, "二手车 01", "车辆图片 · 请替换", "sedan"),
    ("cars/used/used-02.svg",   800, 540, "二手车 02", "车辆图片 · 请替换", "suv"),
    ("cars/used/used-03.svg",   800, 540, "二手车 03", "车辆图片 · 请替换", "sedan"),
    ("cars/used/used-04.svg",   800, 540, "二手车 04", "车辆图片 · 请替换", "suv"),

    ("cars/motorcycle/moto-01.svg", 800, 540, "摩托车 01", "车辆图片 · 请替换", "motorcycle"),
    ("cars/motorcycle/moto-02.svg", 800, 540, "摩托车 02", "车辆图片 · 请替换", "motorcycle"),
    ("cars/motorcycle/moto-03.svg", 800, 540, "摩托车 03", "车辆图片 · 请替换", "motorcycle"),

    ("cars/commercial/com-01.svg", 800, 540, "商用车 01", "车辆图片 · 请替换", "truck"),
    ("cars/commercial/com-02.svg", 800, 540, "商用车 02", "车辆图片 · 请替换", "truck"),
    ("cars/commercial/com-03.svg", 800, 540, "商用车 03", "车辆图片 · 请替换", "truck"),

    ("parts/parts-01.svg",      800, 540, "汽车配件 01", "配件图片 · 请替换", "parts"),
    ("parts/parts-02.svg",      800, 540, "汽车配件 02", "配件图片 · 请替换", "parts"),
    ("parts/parts-03.svg",      800, 540, "汽车配件 03", "配件图片 · 请替换", "parts"),
    ("parts/parts-04.svg",      800, 540, "汽车配件 04", "配件图片 · 请替换", "parts"),

    ("news/news-01.svg",        800, 500, "行业新闻 01", "新闻配图 · 请替换", "news"),
    ("news/news-02.svg",        800, 500, "行业新闻 02", "新闻配图 · 请替换", "news"),
    ("news/news-03.svg",        800, 500, "行业新闻 03", "新闻配图 · 请替换", "news"),
]


def vehicle(kind: str, color: str) -> str:
    """返回居中车辆简笔画 SVG 片段（以 400x180 为基准，居中于 viewBox 中心）。"""
    c = color
    if kind == "motorcycle":
        return f'''
  <g transform="translate(-150,-70)" fill="none" stroke="{c}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="70" cy="130" r="42"/><circle cx="300" cy="130" r="42"/>
    <path d="M70 130 L160 70 L235 70 L300 130"/>
    <path d="M160 70 L120 40 L200 40"/>
    <path d="M235 70 L265 35 L320 35"/>
    <path d="M160 70 L200 130 L300 130"/>
    <path d="M110 55 L200 55"/>
  </g>'''
    if kind == "truck":
        return f'''
  <g transform="translate(-190,-90)" fill="none" stroke="{c}" stroke-width="6" stroke-linejoin="round">
    <rect x="10" y="55" width="210" height="95" rx="4"/>
    <path d="M220 80 L320 80 L370 120 L370 150 L220 150 Z"/>
    <circle cx="80" cy="155" r="26"/><circle cx="290" cy="155" r="26"/>
    <rect x="235" y="95" width="55" height="30" rx="2"/>
  </g>'''
    if kind in ("building", "check"):
        if kind == "building":
            return f'''
  <g transform="translate(-120,-110)" fill="none" stroke="{c}" stroke-width="6" stroke-linejoin="round">
    <rect x="0" y="40" width="240" height="170"/>
    <path d="M0 40 L120 0 L240 40"/>
    <rect x="30" y="75" width="45" height="45"/><rect x="98" y="75" width="45" height="45"/><rect x="166" y="75" width="45" height="45"/>
    <rect x="95" y="140" width="50" height="70"/>
  </g>'''
        return f'''
  <g transform="translate(-110,-100)" fill="none" stroke="{c}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="110" cy="110" r="95"/>
    <path d="M65 110 L98 143 L165 76"/>
  </g>'''
    if kind == "parts":
        return f'''
  <g transform="translate(-110,-100)" fill="none" stroke="{c}" stroke-width="6" stroke-linejoin="round">
    <circle cx="110" cy="110" r="55"/>
    <circle cx="110" cy="110" r="22"/>
    <path d="M110 25 L110 55 M110 165 L110 195 M25 110 L55 110 M165 110 L195 110 M50 50 L72 72 M148 148 L170 170 M170 50 L148 72 M72 148 L50 170"/>
  </g>'''
    if kind == "news":
        return f'''
  <g transform="translate(-100,-105)" fill="none" stroke="{c}" stroke-width="6" stroke-linejoin="round">
    <rect x="10" y="0" width="180" height="210" rx="6"/>
    <path d="M40 45 L160 45 M40 80 L160 80 M40 115 L160 115 M40 150 L120 150"/>
  </g>'''

    # 默认轿车 / SUV
    roof = "M120 118 L165 68 L275 68 L320 118" if kind == "suv" else "M125 118 L175 75 L265 75 L315 118"
    return f'''
  <g transform="translate(-190,-85)" fill="none" stroke="{c}" stroke-width="6" stroke-linejoin="round">
    <path d="M25 130 L60 118 {roof} L320 118 L375 130 L390 165 L15 165 Z"/>
    <path d="M60 118 L320 118"/>
    <circle cx="105" cy="165" r="30"/><circle cx="305" cy="165" r="30"/>
    <path d="M195 118 L195 165"/>
  </g>'''


def make_svg(w: int, h: int, title: str, subtitle: str, kind: str) -> str:
    blue = "#2563eb"
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#ffffff"/>
      <stop offset="1" stop-color="#eaf2fc"/>
    </linearGradient>
    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M40 0 L0 0 0 40" fill="none" stroke="#2563eb" stroke-opacity="0.06" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="{w}" height="{h}" fill="url(#bg)"/>
  <rect width="{w}" height="{h}" fill="url(#grid)"/>
  <polygon points="{w},{0} {w},{h//2} {w//2},{0}" fill="#2563eb" fill-opacity="0.05"/>
  <polygon points="0,{h} {w//3},{h} 0,{h*2//3}" fill="#2563eb" fill-opacity="0.04"/>
  <rect x="3" y="3" width="{w-6}" height="{h-6}" fill="none" stroke="#93c5fd" stroke-width="2"/>
  <g opacity="0.8">{vehicle(kind, blue)}</g>
  <text x="{w//2}" y="{h//2 + 108}" text-anchor="middle" fill="#1e3a5f" font-family="sans-serif" font-size="{max(22, w//38)}" font-weight="700" letter-spacing="4">{title}</text>
  <text x="{w//2}" y="{h//2 + 148}" text-anchor="middle" fill="#64748b" font-family="sans-serif" font-size="{max(14, w//62)}" letter-spacing="2">{subtitle}</text>
  <text x="26" y="40" fill="#94a3b8" font-family="sans-serif" font-size="18" letter-spacing="3">PLACEHOLDER</text>
</svg>
'''


def main() -> None:
    count = 0
    for rel, w, h, title, subtitle, kind in IMAGES:
        path = ROOT / rel
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(make_svg(w, h, title, subtitle, kind), encoding="utf-8")
        count += 1
    print(f"Generated {count} placeholder images in {ROOT}")


if __name__ == "__main__":
    main()
