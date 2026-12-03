// Blog cover images in the team's colors: a photo, the post's title and the team name (1280x720 cover.webp and a
// 640x360 cover-640.webp in public/blog/<slug>/). For posts without a video thumbnail or a photo of their own.
// Usage: node scripts/blog-cover.cjs <slug> <photo path> "<title>" ["<eyebrow>"]
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const [slug, photoPath, title, eyebrow = 'Twin Cities real estate'] = process.argv.slice(2);
if (!slug || !photoPath || !title) { console.error('usage: node scripts/blog-cover.cjs <slug> <photo> "<title>" ["<eyebrow>"]'); process.exit(1); }
const root = path.resolve(__dirname, '..');
const b64 = (p) => fs.readFileSync(p).toString('base64');
const font = (f) => 'data:font/woff2;base64,' + b64(path.join(root, 'node_modules', f));
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
  await p.setContent(`<!doctype html><html><head><style>
    @font-face { font-family: Figtree; font-weight: 300 900; src: url(${font('@fontsource-variable/figtree/files/figtree-latin-wght-normal.woff2')}); }
    @font-face { font-family: 'Cormorant Garamond'; font-weight: 500; src: url(${font('@fontsource/cormorant-garamond/files/cormorant-garamond-latin-500-normal.woff2')}); }
    </style></head><body style="margin:0">
    <div style="position:relative;width:1280px;height:720px;overflow:hidden;background:#1f1b1c;font-family:Figtree,Arial,sans-serif">
      <img src="data:image/jpeg;base64,${b64(photoPath)}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover">
      <div style="position:absolute;inset:0;background:linear-gradient(90deg,rgba(31,27,28,.86) 0%,rgba(31,27,28,.62) 50%,rgba(31,27,28,.15) 100%)"></div>
      <div style="position:absolute;left:72px;top:150px;width:760px;color:#fff">
        <div style="font-weight:700;font-size:22px;letter-spacing:.2em;text-transform:uppercase;color:#ff9b9b">${esc(eyebrow)}</div>
        <div style="margin-top:22px;font-family:'Cormorant Garamond',Georgia,serif;font-weight:500;font-size:68px;line-height:1.04">${esc(title)}</div>
        <div style="margin-top:30px;width:120px;height:5px;background:#d40000"></div>
      </div>
      <div style="position:absolute;left:0;bottom:0;background:#d40000;color:#fff;font-weight:700;font-size:20px;letter-spacing:.22em;padding:18px 32px 18px 72px">HUERKAMP HOME GROUP</div>
    </div></body></html>`, { waitUntil: 'load' });
  await p.evaluate(() => document.fonts.ready);
  const dir = path.join(root, 'public/blog', slug);
  fs.mkdirSync(dir, { recursive: true });
  const png = path.join(dir, 'cover.png');
  await p.screenshot({ path: png });
  await b.close();
  const { execFileSync } = require('child_process');
  execFileSync('/usr/bin/python3', ['-c', `from PIL import Image\nim=Image.open(${JSON.stringify(png)}).convert('RGB')\nim.save(${JSON.stringify(path.join(dir, 'cover.webp'))},'WEBP',quality=78,method=6)\nim.resize((640,360),Image.LANCZOS).save(${JSON.stringify(path.join(dir, 'cover-640.webp'))},'WEBP',quality=72,method=6)`]);
  fs.unlinkSync(png);
  console.log('cover', slug);
})();
