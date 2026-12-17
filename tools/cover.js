// Картинки для шарингу 1200×630 у темі «капучино/техно».
//   Обкладинка статті: node tools/cover.js <slug> "<title>" "<number>" "<date_uk>"  → signal/img/<slug>.png
//   Головна картинка сайту: node tools/cover.js og                                 → assets/og.png
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const [slug, title, number, date] = process.argv.slice(2);
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const img = (f) => 'data:image/jpeg;base64,' + fs.readFileSync(path.join(ROOT, 'assets/img', f)).toString('base64');

const ticks = Array.from({ length: 72 }, (_, i) => `<line x1="200" y1="6" x2="200" y2="${i % 6 ? 16 : 26}" transform="rotate(${i * 5} 200 200)"/>`).join('');
const ring = (cls) => `<svg class="ring ${cls}" viewBox="0 0 400 400"><circle cx="200" cy="200" r="194" class="r1"/><circle cx="200" cy="200" r="168" class="r2"/><path d="M200 32 A168 168 0 0 1 368 200" class="arc"/><g class="ticks">${ticks}</g></svg>`;

const css = `
html,body{margin:0}
body{width:1200px;height:630px;overflow:hidden;position:relative;color:#24180F;font-family:"Onest",system-ui,sans-serif;
  background:radial-gradient(760px 520px at 82% 50%,rgba(185,118,63,.20),transparent 65%),#EAE0D1}
.grid{position:absolute;inset:0;opacity:.5;
  background:repeating-linear-gradient(90deg,rgba(36,24,15,.13) 0 1px,transparent 1px 80px),repeating-linear-gradient(0deg,rgba(36,24,15,.13) 0 1px,transparent 1px 80px);
  -webkit-mask-image:radial-gradient(110% 100% at 75% 45%,#000 25%,transparent 78%)}
.grain{position:absolute;inset:0;opacity:.10;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .3 0 0 0 0 .2 0 0 0 0 .1 0 0 0 1 0'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)'/%3E%3C/svg%3E")}
.ring{position:absolute;overflow:visible}
.ring circle,.ring path{fill:none}
.ring .r1{stroke:rgba(36,24,15,.18);stroke-width:1}
.ring .r2{stroke:rgba(36,24,15,.18);stroke-width:1;stroke-dasharray:2 6}
.ring .arc{stroke:rgba(138,75,34,.6);stroke-width:1.6}
.ring .ticks line{stroke:#6A5541;stroke-width:1;opacity:.45}
.lbl{font-size:16px;font-weight:500;letter-spacing:.26em;text-transform:uppercase;color:#6A5541;display:flex;align-items:center;gap:14px}
.lbl::before{content:"";width:28px;height:1px;background:#8A4B22}
.dia{display:inline-block;width:8px;height:8px;background:#8A4B22;transform:rotate(45deg)}
h1{font-family:"Unbounded",sans-serif;font-weight:300;text-transform:uppercase;letter-spacing:.02em;line-height:1.06;margin:0}
.br{position:absolute;width:30px;height:30px;border:0 solid #8A4B22}
.br.tl{border-top-width:1px;border-left-width:1px}.br.brr{border-bottom-width:1px;border-right-width:1px}
.by{display:flex;align-items:center;gap:16px;font-size:20px;color:#57432F}
.by img{width:52px;height:52px;object-fit:cover;border-radius:2px;filter:grayscale(1) sepia(.35) contrast(1.06)}
.by b{color:#24180F;font-weight:600}
.tag{position:absolute;font-size:13px;letter-spacing:.24em;text-transform:uppercase;color:#6A5541;white-space:nowrap}
`;

const post = () => `
<div class="grid"></div>
${ring('rp')}
<style>.rp{width:760px;height:760px;right:-300px;top:-65px}
.wrap{position:absolute;inset:0;padding:62px 72px;display:grid;grid-template-rows:auto 1fr auto;gap:24px}
.mid{display:flex;align-items:center}
h1{max-width:900px;font-size:60px}</style>
<div class="wrap">
  <div class="lbl">Сигнал · №${esc(number)} · ${esc(date)}</div>
  <div class="mid"><h1 id="t">${esc(title)}</h1></div>
  <div class="by"><img src="${img('portrait-480.jpg')}"><div><b>Олександр Бенца</b> · alexbentsa.com/signal</div></div>
</div>
<span class="tag" style="right:72px;top:64px"><i class="dia"></i>&nbsp;&nbsp;SYS · ${esc(number)}</span>
<div class="grain"></div>`;

const og = () => `
<div class="grid"></div>
<style>.wrap{position:absolute;left:72px;top:0;bottom:0;width:640px;display:grid;align-content:center;gap:26px}
h1{font-size:58px}
.wrap .lbl{font-size:14px;letter-spacing:.2em}
.lead{font-size:23px;line-height:1.45;color:#57432F;margin:0;max-width:600px}
.ph{position:absolute;left:784px;top:125px;width:340px;height:380px}
.ph img{width:340px;height:380px;object-fit:cover;display:block;border-radius:3px;filter:grayscale(1) sepia(.35) saturate(1.05) contrast(1.06);box-shadow:0 50px 90px -40px rgba(40,22,10,.6)}
.rg{width:560px;height:560px;left:674px;top:35px}
.br.tl{left:770px;top:111px}.br.brr{left:1108px;top:489px}
.url{position:absolute;left:72px;bottom:44px;font-size:18px;letter-spacing:.2em;text-transform:uppercase;color:#6A5541}</style>
${ring('rg')}
<div class="ph"><img src="${img('portrait-800.jpg')}"></div>
<i class="br tl"></i><i class="br brr"></i>
<span class="tag" style="left:784px;top:72px">SYS · 01</span>
<span class="tag" style="right:76px;bottom:66px"><i class="dia"></i>&nbsp;&nbsp;Статус: у роботі</span>
<div class="wrap">
  <div class="lbl">Олександр Бенца · системи, автоматизація, ШІ</div>
  <h1>Переношу бізнеси в майбутнє.</h1>
  <p class="lead">Бачу проблему, яку всі обходять, і будую систему, що працює без мене.</p>
</div>
<div class="url">alexbentsa.com</div>
<div class="grain"></div>`;

(async () => {
  const isOg = slug === 'og';
  const b = await chromium.launch();
  const p = await (await b.newContext({ viewport: { width: 1200, height: 630 } })).newPage();
  await p.setContent(`<!doctype html><html><head><meta charset="utf-8">
  <link href="https://fonts.googleapis.com/css2?family=Onest:wght@400;500;600&family=Unbounded:wght@300&display=block" rel="stylesheet">
  <style>${css}</style></head><body>${isOg ? og() : post()}</body></html>`);
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(400);
  // Довгий заголовок статті зменшуємо, доки не влізе в 4 рядки
  if (!isOg) await p.evaluate(() => {
    const t = document.getElementById('t'); let s = 60;
    while (s > 36 && t.getBoundingClientRect().height > s * 1.06 * 4 + 2) { s -= 2; t.style.fontSize = s + 'px'; }
  });
  const out = isOg ? path.join(ROOT, 'assets/og.png') : path.join(ROOT, `signal/img/${slug}.png`);
  await p.screenshot({ path: out });
  await b.close();
  // 256 кольорів: файл удвічі легший, прев'ю в месенджерах вантажиться швидше
  require('child_process').spawnSync('python3', ['-c', "import sys;from PIL import Image;f=sys.argv[1];Image.open(f).convert('RGB').quantize(colors=256,method=Image.Quantize.MEDIANCUT).save(f,optimize=True)", out]);
})();
