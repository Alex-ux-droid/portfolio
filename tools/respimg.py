# Робить зменшені копії картинок (480/800/1200) і переписує <picture> на srcset+sizes.
# Запуск: python3 tools/respimg.py cases/new-case.html (тільки <picture> без srcset; безпечно запускати повторно)
import re,sys
from pathlib import Path
from PIL import Image
ROOT=Path('/home/user/portfolio')
def variant(src_rel, w):
    """src_rel like ../assets/img/x/y.jpg (relative to page). Returns new rel path, creating files."""
    base=ROOT/src_rel.replace('../','')
    stem=base.with_suffix('');
    for ext in ('.jpg','.webp'):
        out=Path(str(stem)+f'-{w}{ext}')
        if not out.exists():
            im=Image.open(str(stem)+ext).convert('RGB')
            h=round(im.height*w/im.width); im=im.resize((w,h),Image.LANCZOS)
            if ext=='.jpg': im.save(out,quality=82,progressive=True,optimize=True)
            else: im.save(out,quality=82,method=6)
    return
PIC=re.compile(r'<picture><source srcset="([^"]+)\.webp" type="image/webp"><img src="\1\.jpg"([^>]*?)width="(\d+)" height="(\d+)"([^>]*)></picture>')
CTX=re.compile(r'class="(sm-grid-2|sm-grid|sm-hero|sm-cols|sm-lead|sm-pair|case-card)')
def process(page):
    s=page.read_text(encoding='utf-8'); n=0
    def sub(m):
        nonlocal n
        base,attrs1,w,h,attrs2=m.groups(); w=int(w)
        full=m.group(0)
        if 'portrait' in base:
            if w<=64 and base.endswith('portrait-800'):
                variant(base.replace('-800','')+'.jpg',120)
                nb=base.replace('-800','')
                n+=1
                return f'<picture><source srcset="{nb}-120.webp 120w, {nb}-480.webp 480w" sizes="{w}px" type="image/webp"><img src="{nb}-120.jpg" srcset="{nb}-120.jpg 120w, {nb}-480.jpg 480w" sizes="{w}px"{attrs1}width="{w}" height="{h}"{attrs2}></picture>'
            return full
        if w<=600: return full
        widths=[x for x in (480,800,1200) if x<w*0.9]
        for ww in widths: variant(base+'.jpg',ww)
        before=s[:m.start()]
        ctxs=CTX.findall(before); ctx=ctxs[-1] if ctxs else ''
        if 'fetchpriority="high"' in attrs1+attrs2: sizes='100vw'
        elif ctx=='case-card': sizes='(max-width: 860px) 100vw, 50vw'
        elif ctx=='sm-grid': sizes='(max-width: 860px) 100vw, (max-width: 1000px) 50vw, 33vw'
        else: sizes='(max-width: 860px) 100vw, 50vw'
        cand=lambda ext: ', '.join([f'{base}-{ww}{ext} {ww}w' for ww in widths]+[f'{base}{ext} {w}w'])
        n+=1
        return f'<picture><source srcset="{cand(".webp")}" sizes="{sizes}" type="image/webp"><img src="{base}.jpg" srcset="{cand(".jpg")}" sizes="{sizes}"{attrs1}width="{w}" height="{h}"{attrs2}></picture>'
    s2=PIC.sub(sub,s)
    if n: page.write_text(s2,encoding='utf-8')
    print(page, n)
for a in sys.argv[1:]: process(Path(a))
