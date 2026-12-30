/* Run with node --test scripts/check-brand.cjs. No dependencies. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { resolve } = require('node:path');
const src = (path, encoding = 'utf8') => readFileSync(resolve(__dirname, '..', path), encoding);
const title = 'JORGE/GWD | Frontend Developer';
const palette = { navy: '#002450', petrol: '#185B7D', yellow: '#F4D03F', amber: '#FFC15A', ink: '#151922', ice: '#F2F5FA' };
const luminance = hex => {
  const rgb = hex.slice(1).match(/../g).map(x => parseInt(x,16)/255).map(x=>x<=0.04045?x/12.92:((x+0.055)/1.055)**2.4);
  return rgb[0]*0.2126+rgb[1]*0.7152+rgb[2]*0.0722;
};
const contrast = (a,b) => (Math.max(luminance(a),luminance(b))+0.05)/(Math.min(luminance(a),luminance(b))+0.05);
test('Brand name in tab, metadata, footer and accessible logo', () => {
  const html = src('public/index.html');
  assert.ok(html.includes('<title>'+title+'</title>'));
  for (const attr of ['property="og:title"', 'name="twitter:title"'])
    assert.ok(html.includes(attr+' content="'+title+'"'));
  assert.ok(src('src/Components/Common/Footer/Footer.js').includes(title));
  assert.ok(src('src/Components/Common/Header/Logo/Logo.js').includes('alt="JORGE/GWD"'));
  assert.ok(html.includes('https://jorgegwd.vercel.app/'));
  assert.ok(src('src/Components/Common/Header/Codes/Codes.js').includes('https://github.com/JorgeGWD'));
  assert.ok(src('src/Components/Contact/Contact.js').includes('https://twitter.com/JorgeGWD'));
});
test('Vector favicon, multisize ICO, PNG and manifest references', () => {
  const logo = src('src/assets/images/logo.svg');
  assert.match(logo, /<svg\b[^>]*viewBox=/);
  assert.doesNotMatch(logo, /<text\b|<image\b/);
  const favicon = src('public/favicon.svg');
  assert.match(favicon, /viewBox="0 0 400 400"/);
  assert.match(favicon, /fill="#002450"/);
  assert.match(favicon, /fill-rule="evenodd"/);
  const ico = src('public/favicon.ico', null);
  assert.equal(ico.readUInt16LE(2),1);
  assert.equal(ico.readUInt16LE(4),5);
  const sizes = Array.from({length:5},(_,i)=>ico[6+i*16]).sort((a,b)=>a-b);
  assert.deepEqual(sizes,[16,24,32,48,64]);
  const manifest = JSON.parse(src('public/manifest.json'));
  assert.equal(manifest.short_name,'JORGE/GWD');
  assert.equal(manifest.theme_color,palette.navy);
  assert.equal(manifest.background_color,palette.ice);
  for (const i of manifest.icons) assert.ok(src('public/'+i.src,null).length>0);
  for (const [name,size] of [['apple-touch-icon.png',180],['icon-192.png',192],['icon-512.png',512]]) {
    const png=src('public/'+name,null);
    assert.equal(png.readUInt32BE(16),size);
    assert.equal(png.readUInt32BE(20),size);
  }
});
test('Site palette: primary and accent text contrast on solid backgrounds', () => {
  const sass = src('src/_variables.sass');
  for (const color of Object.values(palette)) assert.ok(sass.includes(color));
  for (const bg of [palette.navy,palette.petrol]) for (const fg of ['#FFFFFF',palette.yellow,palette.amber]) {
    assert.ok(contrast(fg,bg)>=4.5,`${fg} / ${bg} = ${contrast(fg,bg).toFixed(2)}`);
  }
  for (const fg of [palette.navy,palette.petrol,palette.ink]) assert.ok(contrast(fg,palette.ice)>=4.5);
});
