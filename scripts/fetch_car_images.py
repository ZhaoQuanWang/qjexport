#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
从 Wikimedia Commons 下载真实车型图片（CC 授权，可商用需署名）。
输出 WebP 到 public/images/cars/ 对应目录，并生成 attribution.json 记录来源/作者/许可。
"""
import json, os, re, sys, time, urllib.parse, urllib.request
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IMG_ROOT = os.path.join(ROOT, 'public', 'images')
API = 'https://commons.wikimedia.org/w/api.php'
UA = 'Mozilla/5.0 (compatible; JingshengAuto/1.0; +https://www.jszcauto.com)'

# 车型清单：(输出文件名, 目录, [搜索词候选])
CARS = [
    # 二手车 TOP10（俄罗斯热销）
    ('used-01', 'cars/used', ['Toyota Camry XV70', 'Toyota Camry 2018']),
    ('used-02', 'cars/used', ['Hyundai Solaris', 'Hyundai Verna 2017']),
    ('used-03', 'cars/used', ['Kia Rio 2017', 'Kia Rio K2']),
    ('used-04', 'cars/used', ['LADA Granta', 'Lada Granta 2019']),
    ('used-05', 'cars/used', ['LADA Vesta', 'Lada Vesta 2018']),
    ('used-06', 'cars/used', ['Toyota RAV4 XA50', 'Toyota RAV4 2019']),
    ('used-07', 'cars/used', ['Kia Sportage 2017', 'Kia Sportage KX']),
    ('used-08', 'cars/used', ['Nissan Qashqai 2018', 'Nissan Qashqai J11']),
    ('used-09', 'cars/used', ['Mazda CX-5 2018', 'Mazda CX-5 KF']),
    ('used-10', 'cars/used', ['BMW 5 Series G30', 'BMW 530i G30']),
    # 新车（中国品牌在俄热销）
    ('new-01', 'cars/new', ['Haval Jolion', 'Haval Jolion 2021']),
    ('new-02', 'cars/new', ['Geely Monjaro', 'Geely Xingyue L']),
    ('new-03', 'cars/new', ['Chery Tiggo 7 Pro', 'Chery Tiggo 7']),
    ('new-04', 'cars/new', ['Haval H6 2020', 'Haval H6']),
    ('new-05', 'cars/new', ['Changan CS55 Plus', 'Changan Uni-S']),
    ('new-06', 'cars/new', ['Geely Atlas Pro', 'Geely Boyue Pro']),
    # 商用车
    ('com-01', 'cars/commercial', ['KAMAZ 43118', 'KAMAZ truck']),
    ('com-02', 'cars/commercial', ['KAMAZ 65115', 'KAMAZ dump truck']),
    ('com-03', 'cars/commercial', ['Sinotruk Howo', 'SITRAK C7H']),
    ('com-04', 'cars/commercial', ['GAZelle NEXT', 'GAZ GAZelle']),
    ('com-05', 'cars/commercial', ['Volvo FH truck', 'Volvo FH 2018']),
    # 摩托车
    ('moto-01', 'cars/motorcycle', ['Honda CB650R', 'Honda CB650']),
    ('moto-02', 'cars/motorcycle', ['Yamaha YZF-R3', 'Yamaha R3 motorcycle']),
    ('moto-03', 'cars/motorcycle', ['BMW R 1250 GS', 'BMW GS motorcycle']),
    ('moto-04', 'cars/motorcycle', ['Kawasaki Ninja 400', 'Kawasaki Ninja motorcycle']),
    # 配件
    ('parts-01', 'parts', ['Brake pads car', 'Disc brake rotor car']),
    ('parts-02', 'parts', ['Oil filter car', 'Car oil filter']),
    ('parts-03', 'parts', ['Car battery', 'Lead acid battery car']),
    ('parts-04', 'parts', ['Alloy wheel car', 'Car alloy wheels']),
]


def api_get(params):
    params = dict(params)
    params['format'] = 'json'
    url = API + '?' + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, headers={'User-Agent': UA})
    for attempt in range(3):
        try:
            with urllib.request.urlopen(req, timeout=25) as r:
                return json.loads(r.read().decode('utf-8'))
        except Exception as e:
            if attempt == 2:
                print('  API fail:', e, file=sys.stderr)
                return None
            time.sleep(2)


def clean_html(s):
    return re.sub(r'<[^>]+>', '', s or '').strip()


def search_image(term):
    data = api_get({
        'action': 'query', 'generator': 'search', 'gsrsearch': term + ' filetype:bitmap',
        'gsrnamespace': 6, 'gsrlimit': 8, 'prop': 'imageinfo',
        'iiprop': 'url|extmetadata|size', 'iiurlwidth': 1000,
    })
    if not data or 'query' not in data:
        return None
    pages = data['query'].get('pages', {})
    cands = []
    for p in pages.values():
        ii = (p.get('imageinfo') or [{}])[0]
        url = ii.get('thumburl') or ii.get('url')
        if not url:
            continue
        w, h = ii.get('width', 0), ii.get('height', 0)
        if w < 640 or h < 400:
            continue
        # 排除地图、标志、图纸类
        title = p.get('title', '').lower()
        if any(x in title for x in ['logo', 'svg', 'map', 'diagram', 'badge', 'icon', 'flag']):
            continue
        em = ii.get('extmetadata', {})
        cands.append({
            'title': p.get('title', ''),
            'thumb': url,
            'page': 'https://commons.wikimedia.org/wiki/' + urllib.parse.quote(p.get('title', '').replace(' ', '_')),
            'artist': clean_html(em.get('Artist', {}).get('value', ''))[:120],
            'license': em.get('LicenseShortName', {}).get('value', ''),
            'licenseurl': em.get('LicenseUrl', {}).get('value', ''),
            'w': w, 'h': h,
        })
    # 优先横图、宽高比合适
    cands.sort(key=lambda c: -min(c['w'], c['h']))
    return cands


def download_and_convert(url, outpath, target_w=1000):
    req = urllib.request.Request(url, headers={'User-Agent': UA})
    tmp = outpath + '.tmp'
    with urllib.request.urlopen(req, timeout=40) as r, open(tmp, 'wb') as f:
        f.write(r.read())
    im = Image.open(tmp).convert('RGB')
    w, h = im.size
    if w > target_w:
        im = im.resize((target_w, int(h * target_w / w)), Image.LANCZOS)
    im.save(outpath, 'WEBP', quality=82, method=6)
    os.remove(tmp)
    return os.path.getsize(outpath)


def main():
    attribution = {}
    failed = []
    for name, folder, terms in CARS:
        outdir = os.path.join(IMG_ROOT, folder.replace('/', os.sep))
        os.makedirs(outdir, exist_ok=True)
        outpath = os.path.join(outdir, name + '.webp')
        if os.path.exists(outpath) and os.path.getsize(outpath) > 8000:
            print(f'SKIP {folder}/{name} (exists)')
            continue
        print(f'FETCH {folder}/{name} <- {terms[0]}')
        picked = None
        for term in terms:
            cands = search_image(term) or []
            if cands:
                picked = cands[0]
                break
        if not picked:
            print(f'  !! no candidate for {name}', file=sys.stderr)
            failed.append(name)
            continue
        try:
            size = download_and_convert(picked['thumb'], outpath)
            attribution[folder + '/' + name] = {
                'source': picked['page'], 'title': picked['title'],
                'artist': picked['artist'], 'license': picked['license'],
                'licenseurl': picked['licenseurl'],
            }
            print(f'  OK {size} bytes | {picked["license"]} | {picked["artist"][:40]}')
        except Exception as e:
            print(f'  !! download fail {name}: {e}', file=sys.stderr)
            failed.append(name)
        time.sleep(0.6)

    with open(os.path.join(ROOT, 'scripts', 'image-attribution.json'), 'w', encoding='utf-8') as f:
        json.dump(attribution, f, ensure_ascii=False, indent=2)
    print(f'\nDONE. success={len(attribution)} failed={len(failed)}')
    if failed:
        print('FAILED:', ', '.join(failed))


if __name__ == '__main__':
    main()
