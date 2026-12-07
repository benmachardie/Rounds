#!/usr/bin/env python3
"""Builds Rounds from src/ into this folder: index.html (one file, inline CSS and JS), manifest.webmanifest and sw.js.

Run:  python3 build.py && node --check .build/check.js
Optional privacy check: ROUNDS_BLOCKLIST="word1,word2" python3 build.py  (fails if any word ends up in the app)
"""
import json, os

ROOT = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(ROOT, 'src')
read = lambda n: open(os.path.join(SRC, n), encoding='utf-8').read()

# joined in this order inside one function, so later modules can use earlier ones
MODULES = ['core.js', 'routines.js', 'yoga.js', 'stretch.js', 'gym.js', 'body.js', 'say.js', 'money.js', 'debts.js',
           'learn.js', 'work.js', 'todo.js', 'recap.js', 'diary.js', 'today.js', 'settings.js', 'main.js']

css = read('style.css')
markup = read('markup.html')
js = '\n'.join(read(n) for n in MODULES)
os.makedirs(os.path.join(ROOT, '.build'), exist_ok=True)
open(os.path.join(ROOT, '.build', 'check.js'), 'w', encoding='utf-8').write('"use strict";\n' + js)

head = ('<!doctype html>\n<html lang="en-GB">\n<head>\n<meta charset="utf-8">\n'
        '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n'
        '<meta name="apple-mobile-web-app-capable" content="yes">\n<meta name="mobile-web-app-capable" content="yes">\n'
        '<meta name="apple-mobile-web-app-title" content="Rounds">\n<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">\n'
        '<meta name="theme-color" content="#000000">\n<meta name="color-scheme" content="dark">\n'
        '<title>Rounds</title>\n<link rel="manifest" href="manifest.webmanifest">\n'
        '<link rel="apple-touch-icon" href="icon-180.png">\n<link rel="icon" type="image/png" href="icon-192.png">\n'
        '<script>window.ROUNDS_PWA=true;</script>\n'
        '<style>[hidden]{display:none!important}img{max-width:100%}</style>\n'
        '<style>\n' + css + '</style>\n</head>\n<body>\n')
page = head + markup + '<script>\n(function(){\n"use strict";\n' + js + '\n})();\n</script>\n</body>\n</html>\n'

for bad in [w.strip() for w in os.environ.get('ROUNDS_BLOCKLIST', '').split(',') if w.strip()]:
    assert bad.lower() not in page.lower(), 'blocked word in the build: ' + bad

open(os.path.join(ROOT, 'index.html'), 'w', encoding='utf-8').write(page)
manifest = {"name": "Rounds", "short_name": "Rounds", "description": "Routines, to-dos, money, gym, yoga and a diary.",
            "start_url": "./", "scope": "./", "display": "standalone",
            "background_color": "#000000", "theme_color": "#000000",
            "icons": [{"src": "icon-192.png", "sizes": "192x192", "type": "image/png"},
                      {"src": "icon-512.png", "sizes": "512x512", "type": "image/png"},
                      {"src": "icon-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable"}]}
json.dump(manifest, open(os.path.join(ROOT, 'manifest.webmanifest'), 'w', encoding='utf-8'), indent=2)
open(os.path.join(ROOT, 'sw.js'), 'w', encoding='utf-8').write(read('sw.js'))
print('built', len(page), 'bytes')
