#!/usr/bin/env python3
"""按精确标题下载最终选定的真实车型/配件图片，转 WebP 存到 public/images，并写署名记录。
所有车型均为中国生产、可出口；图片来自 Wikimedia Commons 的 CC 授权真实照片。"""
import urllib.request, urllib.parse, json, time, re, os, io
from PIL import Image

UA = {'User-Agent': 'AutoExportSite/1.0 (image research; contact: exporter@example.com)'}
ROOT = 'public/images'
ATTR = 'scripts/image-attribution.json'

def api(params, tries=5):
    url = 'https://commons.wikimedia.org/w/api.php?' + urllib.parse.urlencode(params)
    for k in range(tries):
        try:
            return json.load(urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=30))
        except Exception as e:
            if getattr(e, 'code', None) == 429 or '429' in str(e):
                time.sleep(12 * (k + 1))
            else:
                time.sleep(4)
    return {}

def bytitle(title, width=1200):
    d = api({'action': 'query', 'titles': 'File:' + title, 'prop': 'imageinfo',
             'iiprop': 'url|size|extmetadata', 'iiurlwidth': width, 'format': 'json'})
    for p in d.get('query', {}).get('pages', {}).values():
        ii = (p.get('imageinfo') or [{}])[0]
        if not ii.get('thumburl') and not ii.get('url'):
            continue
        em = ii.get('extmetadata', {})
        artist = re.sub(r'<[^>]+>', '', em.get('Artist', {}).get('value', ''))[:100]
        return {
            'url': ii.get('thumburl') or ii.get('url'),
            'title': p.get('title', '').replace('File:', ''),
            'page': 'https://commons.wikimedia.org/wiki/' + urllib.parse.quote(p.get('title', '').replace(' ', '_')),
            'artist': artist,
            'license': em.get('LicenseShortName', {}).get('value', ''),
            'licenseurl': em.get('LicenseUrl', {}).get('value', ''),
        }
    return None

def download_webp(url, out, maxw=1200):
    data = urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60).read()
    im = Image.open(io.BytesIO(data)).convert('RGB')
    if im.width > maxw:
        h = round(im.height * maxw / im.width)
        im = im.resize((maxw, h), Image.LANCZOS)
    os.makedirs(os.path.dirname(out), exist_ok=True)
    im.save(out, 'WEBP', quality=82, method=6)
    return (im.width, im.height, os.path.getsize(out) // 1024)

# (目标文件, Commons精确标题)
JOBS = [
    # --- 二手车（中国品牌）---
    ('cars/used/used-h6.webp',       'Haval H6 III 007.jpg'),
    ('cars/used/used-emgrand.webp',  'Geely Emgrand IV 010.jpg'),
    ('cars/used/used-arrizo.webp',   'Chery Arrizo 8 004.jpg'),
    ('cars/used/used-qin.webp',      'BYD Qin L 001.jpg'),
    ('cars/used/used-mgzs.webp',     '2024 MG ZS 1.5 COM in Moon White, 06-22-2024.jpg'),
    ('cars/used/used-boyue.webp',    'Moscow, Geely Atlas Pro, June 2025 01.jpg'),
    ('cars/used/used-tiggo8.webp',   'Chery Tiggo 8 Pro 001.jpg'),
    ('cars/used/used-unis.webp',     '2024 Changan UNI-S grey.jpg'),
    # --- 新车/燃油 ---
    ('cars/new/new-jolion.webp',  '2023 Haval Jolion HEV Sport.jpg'),
    ('cars/new/new-tiggo7.webp',  'Chery Tiggo 7 Plus 001.jpg'),
    ('cars/new/new-monjaro.webp', 'Geely Xingyue L 001.jpg'),
    ('cars/new/new-h6.webp',      '2022 Great Wall Haval H6 PHEV (front).jpg'),
    ('cars/new/new-cs75.webp',    '2019 Chang\'an CS75 Plus (front).jpg'),
    # --- 新车/新能源纯电 ---
    ('cars/new/new-atto3.webp',   'BYD Atto 3 1X7A6454.jpg'),
    ('cars/new/new-dolphin.webp', 'BYD Dolphin (Global version) IMG 9507.jpg'),
    ('cars/new/new-han.webp',     'BYD Han EV 007.jpg'),
    # --- 新能源旗舰（混动/增程）---
    ('cars/new/new-l9.webp',      'Li Auto L9.jpg'),
    ('cars/new/new-l6.webp',      'Li L6, Astana (P1190742).jpg'),
    ('cars/new/new-zeekr.webp',   'Moscow - Zeekr 001 - 2025-9.jpg'),
    # --- 商用车（中国品牌）---
    ('cars/commercial/com-sitrak.webp',  'AML Sinotruk Sitrak T7H prime mover, Bangladesh. (31083259593).jpg'),
    ('cars/commercial/com-shacman.webp', 'Moscow, Shacman F3000, Aug 2025 02.jpg'),
    ('cars/commercial/com-foton.webp',   '2014 Foton Auman 3339 GTL.jpg'),
    ('cars/commercial/com-howo.webp',    'BIWTC Sinotruck Howo 371 wrecker (23909401603).jpg'),
    # --- 摩托车（中国品牌）---
    ('cars/motorcycle/moto-qj.webp',     'QJMotor SRK 600.jpg'),
    ('cars/motorcycle/moto-voge.webp',   'Voge DS900X.jpg'),
    ('cars/motorcycle/moto-loncin.webp', 'Loncin Voge Brivido 300R.jpg'),
    # --- 配件 ---
    ('parts/parts-brake.webp',   'Brake pad.jpg'),
    ('parts/parts-oil.webp',     'Engine oil filter.JPG'),
    ('parts/parts-battery.webp', 'Lead-acid automotive battery, 55 Ah.jpg'),
    ('parts/parts-wheel.webp',   'Macro of the Aluminum rim wheel (Unsplash).jpg'),
]

def main():
    attr = json.load(open(ATTR, encoding='utf-8')) if os.path.exists(ATTR) else {}
    ok, fail = 0, []
    for out_rel, title in JOBS:
        print(f'[{out_rel}] <- {title[:55]}', flush=True)
        info = bytitle(title)
        if not info:
            print('   FAIL: title not found', flush=True); fail.append(out_rel); continue
        try:
            w, h, kb = download_webp(info['url'], os.path.join(ROOT, out_rel))
            key = out_rel[:-5]  # 去 .webp
            attr[key] = {'source': info['page'], 'title': info['title'],
                         'artist': info['artist'], 'license': info['license'],
                         'licenseurl': info['licenseurl']}
            print(f'   OK {w}x{h} {kb}KB | {info["license"]}', flush=True)
            ok += 1
        except Exception as e:
            print('   FAIL download:', str(e)[:70], flush=True); fail.append(out_rel)
        json.dump(attr, open(ATTR, 'w', encoding='utf-8'), ensure_ascii=False, indent=2)
        time.sleep(2.5)
    json.dump(attr, open(ATTR, 'w', encoding='utf-8'), ensure_ascii=False, indent=2)
    print(f'\nDONE ok={ok} fail={len(fail)}', flush=True)
    for f in fail: print('   FAILED:', f, flush=True)

if __name__ == '__main__':
    main()
