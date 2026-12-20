"""Перезбирає llms-full.txt: шапка (до першого ---) + текст <main> кожної сторінки.
Запуск: python3 tools/llms_full.py"""
import re, pathlib
from html.parser import HTMLParser
ROOT = pathlib.Path(__file__).resolve().parent.parent
PAGES = [('Головна', 'index.html', ''), ('Про мене', 'about/index.html', 'about/'),
         ('Кейс: Капусточка', 'cases/kapustochka.html', 'cases/kapustochka'),
         ('Кейс: ЖК Aqua Vita', 'cases/aqua-vita.html', 'cases/aqua-vita'),
         ('Кейс: Турбо Термінал', 'cases/turbo-terminal.html', 'cases/turbo-terminal'),
         ('Кейс: Дільниця 10.6', 'cases/dilnytsia.html', 'cases/dilnytsia'),
         ('Кейс: Smirnovich', 'cases/smirnovich.html', 'cases/smirnovich'),
         ('Кейс: Health Time', 'cases/health-time.html', 'cases/health-time'),
         ('Лабораторія', 'lab/index.html', 'lab/')]
BLOCK = {'p', 'li', 'h1', 'h2', 'h3', 'h4', 'figcaption', 'section', 'div', 'br', 'blockquote', 'summary', 'dt', 'dd'}
class P(HTMLParser):
    def __init__(s): super().__init__(); s.out = []; s.skip = 0; s.on = False
    def handle_starttag(s, t, a):
        if t == 'main': s.on = True
        if t in ('script', 'style', 'svg', 'button', 'video'): s.skip += 1
        if t in BLOCK: s.out.append('\n')
        if t in ('h1', 'h2', 'h3'): s.out.append('#' * int(t[1]) + ' ')
    def handle_endtag(s, t):
        if t == 'main': s.on = False
        if t in ('script', 'style', 'svg', 'button', 'video'): s.skip -= 1
    def handle_data(s, d):
        if s.on and not s.skip: s.out.append(d)
def text(f):
    p = P(); p.feed((ROOT / f).read_text())
    t = re.sub(r'[ \t]+', ' ', ''.join(p.out))
    return '\n'.join(l.strip() for l in t.split('\n') if l.strip() and l.strip() not in ('×',))
src = (ROOT / 'llms-full.txt').read_text()
head = src.split('\n---\n', 1)[0].rstrip()
parts = [head] + [f'# {n}\nURL: https://alexbentsa.com/{u}\n\n{text(f)}' for n, f, u in PAGES]
(ROOT / 'llms-full.txt').write_text('\n\n---\n\n'.join(parts) + '\n')
print('ok', len(parts))
