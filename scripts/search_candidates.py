#!/usr/bin/env python3
"""搜索 Wikimedia Commons 上各车型/配件的候选真实图片，保存候选清单供人工核对。
带退避重试，避免 429 限流。只搜索不下载。"""
import urllib.request, urllib.parse, json, time, os, sys

UA = {'User-Agent': 'AutoExportSite/1.0 (image research; contact: exporter@example.com)'}
OUT = 'scripts/image-candidates.json'

def api(params, tries=4):
    url = 'https://commons.wikimedia.org/w/api.php?' + urllib.parse.urlencode(params)
    for k in range(tries):
        try:
            req = urllib.request.Request(url, headers=UA)
            return json.load(urllib.request.urlopen(req, timeout=30))
        except Exception as e:
            code = getattr(e, 'code', None)
            if code == 429 or '429' in str(e):
                wait = 12 * (k + 1)
                print(f'  429, wait {wait}s', flush=True)
                time.sleep(wait)
            else:
                if k == tries - 1:
                    return {'_error': str(e)[:80]}
                time.sleep(4)
    return {'_error': 'retries exhausted'}

def clean(s):
    import re
    s = re.sub(r'<[^>]+>', '', s or '')
    return ' '.join(s.split())

def search(q, n=12):
    d = api({'action': 'query', 'generator': 'search', 'gsrsearch': q,
             'gsrnamespace': 6, 'gsrlimit': n, 'prop': 'imageinfo',
             'iiprop': 'url|size|extmetadata', 'iiurlwidth': 1000, 'format': 'json'})
    if '_error' in d:
        return {'error': d['_error']}
    out = []
    for p in d.get('query', {}).get('pages', {}).values():
        title = p.get('title', '')
        ii = (p.get('imageinfo') or [{}])[0]
        if ii.get('width', 0) < 500 or ii.get('height', 0) < 350:
            continue
        em = ii.get('extmetadata', {})
        out.append({
            'title': title.replace('File:', ''),
            'thumb': ii.get('thumburl') or ii.get('url'),
            'page': 'https://commons.wikimedia.org/wiki/' + urllib.parse.quote(title.replace(' ', '_')),
            'artist': clean(em.get('Artist', {}).get('value', ''))[:100],
            'license': em.get('LicenseShortName', {}).get('value', ''),
        })
    return {'items': out}

# 每个 key 对应一组搜索关键词（按优先级），选第一个有结果的
QUERIES = {
    # 新车 - 燃油
    'new-jolion':   ['Haval Jolion', 'Haval Jolion 2023', 'Haval Jolion car'],
    'new-tiggo7':   ['Chery Tiggo 7 Pro', 'Chery Tiggo 7', 'Chery Tiggo 7 Plus'],
    'new-monjaro':  ['Geely Monjaro', 'Geely Xingyue L', 'Geely Monjaro 2024'],
    'new-h6':       ['Haval H6', 'Haval H6 2023', 'Haval H6 III'],
    'new-cs75':     ['Changan CS75 Plus', 'Changan CS75', 'Changan CS55 Plus'],
    # 新车 - 纯电
    'ev-atto3':     ['BYD Atto 3', 'BYD Yuan Plus', 'BYD Yuan Plus II'],
    'ev-dolphin':   ['BYD Dolphin', 'BYD Dolphin Surf', 'BYD Dolphin-car'],
    'ev-seal':      ['BYD Seal', 'BYD Seal EV', 'BYD Han EV'],
    # 新车 - 混动/增程
    'hy-l9':        ['Li Xiang L9', 'Li Auto L9', 'Li L9', 'Lixiang L9'],
    'hy-l6':        ['Li Auto L6', 'Li L6 Astana', 'Li Xiang L6', 'Lixiang L6'],
    'hy-zeekr9x':   ['Zeekr 9X', 'Zeekr 009', 'Zeekr 001', 'Zeekr'],
    # 二手车（国产准新车）
    'used-h6':      ['Haval H6', 'Haval H6 Coupe'],
    'used-emgrand': ['Geely Emgrand', 'Geely Emgrand 7', 'Geely Emgrand GT'],
    'used-arrizo':  ['Chery Arrizo 5', 'Chery Arrizo 8', 'Chery Arrizo'],
    'used-qin':     ['BYD Qin', 'BYD Qin Plus', 'BYD Qin L'],
    'used-mgzs':    ['MG ZS', 'MG ZS EV', 'MG5'],
    'used-boyue':   ['Geely Atlas', 'Geely Atlas Pro', 'Geely Boyue'],
    'used-tiggo8':  ['Chery Tiggo 8', 'Chery Tiggo 8 Pro'],
    'used-cs55':    ['Changan CS55', 'Changan Uni-S'],
    # 商用车（中国品牌）
    'com-sitrak':   ['Sinotruk Sitrak', 'SITRAK C7H', 'Sinotruk Howo'],
    'com-shacman':  ['Shacman H3000', 'Shacman truck', 'Shacman F3000'],
    'com-foton':    ['Foton Auman', 'Foton truck', 'Foton Ollin'],
    'com-dongfeng': ['Dongfeng truck', 'Dongfeng KX', 'Dongfeng heavy truck'],
    'com-howo':     ['Sinotruk Howo', 'Howo truck', 'Howo 371'],
    # 摩托车（中国品牌）
    'moto-cfmoto':  ['CFMOTO 650NK', 'CFMOTO', 'CFMOTO 450SR'],
    'moto-qj':      ['QJMotor', 'QJMotor SRK', 'Qianjiang motorcycle'],
    'moto-voge':    ['Voge motorcycle', 'Voge 500R', 'Loncin Voge'],
    'moto-loncin':  ['Loncin motorcycle', 'Loncin CRF'],
    # 配件
    'part-brake':   ['brake pads', 'brake pad set car', 'disc brake pads'],
    'part-oil':     ['oil filter car', 'oil filter engine', 'spin-on oil filter'],
    'part-battery': ['car battery', 'automotive battery', 'lead acid car battery'],
    'part-wheel':   ['alloy wheel rim', 'alloy wheels car', 'car alloy wheel'],
}

def main():
    result = {}
    if os.path.exists(OUT):
        try: result = json.load(open(OUT, encoding='utf-8'))
        except: result = {}
    for key, terms in QUERIES.items():
        if key in result and result[key].get('items'):
            print(f'[skip] {key}', flush=True)
            continue
        print(f'[{key}]', flush=True)
        picked = None
        for t in terms:
            r = search(t)
            items = r.get('items', [])
            print(f'   "{t}" -> {len(items)}' + (f' ERR {r["error"]}' if r.get('error') else ''), flush=True)
            if not r.get('error') and items:
                picked = {'term': t, 'items': items}
                break
            time.sleep(2.5)
        result[key] = picked or {'term': '', 'items': [], 'error': 'no results'}
        json.dump(result, open(OUT, 'w', encoding='utf-8'), ensure_ascii=False, indent=2)
        time.sleep(3)
    json.dump(result, open(OUT, 'w', encoding='utf-8'), ensure_ascii=False, indent=2)
    print('DONE ->', OUT, flush=True)

if __name__ == '__main__':
    main()
