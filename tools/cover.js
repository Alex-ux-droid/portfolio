// Картинки для шарингу 1200×630 у темі «Стеження».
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
body{width:1200px;height:630px;overflow:hidden;position:relative;color:#DCE8EC;font-family:"Onest",system-ui,sans-serif;
  background:radial-gradient(760px 520px at 82% 40%,rgba(92,225,230,.14),transparent 65%),#07090C}
.grid{position:absolute;left:-30%;right:-30%;bottom:-12%;height:58%;opacity:.55;
  background:repeating-linear-gradient(90deg,rgba(255,59,59,.6) 0 1.5px,transparent 1.5px 80px),repeating-linear-gradient(0deg,rgba(255,59,59,.6) 0 1.5px,transparent 1.5px 80px);
  transform:perspective(480px) rotateX(66deg);transform-origin:50% 0;-webkit-mask-image:linear-gradient(180deg,transparent,#000 50%)}
.grain{position:absolute;inset:0;opacity:.14;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .7 0 0 0 0 .85 0 0 0 0 .9 0 0 0 .9 0'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)'/%3E%3C/svg%3E")}
.grain::after{content:"";position:absolute;inset:0;background:repeating-linear-gradient(0deg,rgba(0,0,0,.25) 0 1px,transparent 1px 3px),radial-gradient(130% 100% at 50% 50%,transparent 60%,rgba(0,0,0,.6) 100%)}
.ring{position:absolute;overflow:visible}
.ring circle,.ring path{fill:none}
.ring .r1{stroke:rgba(92,225,230,.2);stroke-width:1}
.ring .r2{stroke:rgba(92,225,230,.2);stroke-width:1;stroke-dasharray:2 6}
.ring .arc{stroke:rgba(255,59,59,.75);stroke-width:1.6}
.ring .ticks line{stroke:#5CE1E6;stroke-width:1;opacity:.35}
.lbl{font-family:"JetBrains Mono",monospace;font-size:16px;font-weight:500;letter-spacing:.16em;text-transform:uppercase;color:#7FEAEE;display:flex;align-items:center;gap:14px}
.lbl::before{content:"";width:10px;height:10px;border-radius:50%;background:#FF3B3B;box-shadow:0 0 10px #FF3B3B}
.dia{display:inline-block;width:8px;height:8px;border-radius:50%;background:#FF3B3B;box-shadow:0 0 8px #FF3B3B}
h1{font-family:"Unbounded",sans-serif;font-weight:300;text-transform:uppercase;letter-spacing:.02em;line-height:1.06;margin:0;text-shadow:-1px 0 rgba(255,59,59,.55),1px 0 rgba(92,225,230,.45)}
h1 em{font-style:normal;color:#FF3B3B;text-shadow:0 0 18px rgba(255,59,59,.55)}
.br{position:absolute;width:30px;height:30px;border:0 solid #5CE1E6}
.br.tl{border-top-width:2px;border-left-width:2px}.br.brr{border-bottom-width:2px;border-right-width:2px}
.by{display:flex;align-items:center;gap:16px;font-size:20px;color:#A3B6BE}
.by img{width:52px;height:52px;object-fit:cover;border-radius:6px;filter:saturate(.4) contrast(1.1)}
.by b{color:#DCE8EC;font-weight:600}
.tag{position:absolute;font-family:"JetBrains Mono",monospace;font-size:13px;letter-spacing:.18em;text-transform:uppercase;color:#7FEAEE;white-space:nowrap}
`;

const post = () => `
<div class="grid"></div>
${ring('rp')}
<style>.grid{height:36%;opacity:.4}.rp{width:760px;height:760px;right:-300px;top:-65px}
.wrap{position:absolute;inset:0;padding:62px 72px;display:grid;grid-template-rows:auto 1fr auto;gap:24px}
.mid{display:flex;align-items:center}
h1{max-width:900px;font-size:60px}</style>
<div class="wrap">
  <div class="lbl">Сигнал · №${esc(number)} · ${esc(date)}</div>
  <div class="mid"><h1 id="t">${esc(title)}</h1></div>
  <div class="by"><img src="${img('portrait-480.jpg')}"><div><b>Олександр Бенца</b> · alexbentsa.com/signal</div></div>
</div>
<span class="tag" style="right:72px;top:64px"><i class="dia"></i>&nbsp;&nbsp;CAM · ${esc(number)}</span>
<div class="grain"></div>`;

const og = () => `
<div class="grid"></div>
<style>.wrap{position:absolute;left:72px;top:0;bottom:0;width:640px;display:grid;align-content:center;gap:26px}
h1{font-size:58px}
.wrap .lbl{font-size:14px;letter-spacing:.2em}
.lead{font-size:23px;line-height:1.45;color:#A3B6BE;margin:0;max-width:600px}
.ph{position:absolute;left:784px;top:125px;width:340px;height:380px}
.ph img{width:340px;height:380px;object-fit:cover;display:block;border-radius:22px;box-shadow:0 0 60px -10px rgba(92,225,230,.35);filter:saturate(.45) contrast(1.12)}
.rg{width:560px;height:560px;left:674px;top:35px}
.br.tl{left:770px;top:111px}.br.brr{left:1108px;top:489px}
.url{position:absolute;left:72px;bottom:44px;font-family:"JetBrains Mono",monospace;font-size:18px;letter-spacing:.16em;text-transform:uppercase;color:#7FEAEE}</style>
${ring('rg')}
<div class="ph"><img src="${img('portrait-800.jpg')}"></div>
<i class="br tl"></i><i class="br brr"></i>
<span class="tag" style="left:784px;top:72px;color:#FF3B3B">● REC · CAM-01</span>
<span class="tag" style="right:76px;bottom:66px"><i class="dia"></i>&nbsp;&nbsp;ID 0001 · MATCH 99.8%</span>
<div class="wrap">
  <div class="lbl">Олександр Бенца · системи для бізнесу</div>
  <h1>Переношу бізнеси в <em>майбутнє</em>.</h1>
  <p class="lead">Будую системи, де власник бачить усе з телефона, а команда працює без мене.</p>
</div>
<div class="url">alexbentsa.com</div>
<div class="grain"></div>`;

(async () => {
  const isOg = slug === 'og';
  const b = await chromium.launch();
  const p = await (await b.newContext({ viewport: { width: 1200, height: 630 } })).newPage();
  await p.setContent(`<!doctype html><html><head><meta charset="utf-8">
  <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500&family=Onest:wght@400;500;600&family=Unbounded:wght@300&display=block" rel="stylesheet">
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
