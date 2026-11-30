#!/usr/bin/env python3
"""Локальний сервер з правилами Cloudflare: /x → x.html, /dir/ → dir/index.html, 404 → 404.html.
Запуск: python3 tools/serve.py [порт]"""
import http.server, os, sys, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **k): super().__init__(*a, directory=str(ROOT), **k)
    def translate_path(self, path):
        p = path.split('?')[0].split('#')[0]
        fs = ROOT / p.lstrip('/')
        if p.endswith('/') and (fs / 'index.html').exists(): return str(fs / 'index.html')
        if fs.is_file(): return str(fs)
        if (ROOT / (p.lstrip('/') + '.html')).is_file(): return str(ROOT / (p.lstrip('/') + '.html'))
        return str(ROOT / '404.html')
    def log_message(self, *a): pass
port = int(sys.argv[1]) if len(sys.argv) > 1 else 8090
http.server.ThreadingHTTPServer(('127.0.0.1', port), H).serve_forever()
