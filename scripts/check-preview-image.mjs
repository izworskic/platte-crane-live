// Run after `next build`. The development server prints local preview addresses,
// so the published addresses can only be checked against the production build.
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';

const port = 3987, base = '/national-tools/platte-crane-live', local = 'http://127.0.0.1:' + port;
const published = 'https://chrisizworski.com' + base + '/';
const server = spawn('npx', ['next', 'start', '-p', String(port)], {stdio: 'ignore'});
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
try {
  let html = '';
  for (let i = 0; i < 120 && !html; i++) {
    try { const page = await fetch(local + base); if (page.ok) html = await page.text(); } catch { /* still starting */ }
    if (!html) await wait(500);
  }
  assert.ok(html, 'the built page did not start');
  for (const [tag, route] of [['property="og:image"', 'opengraph-image'], ['name="twitter:image"', 'twitter-image']]) {
    const address = new RegExp('<meta ' + tag + ' content="([^"]+)"').exec(html)?.[1].replaceAll('&amp;', '&');
    assert.ok(address?.startsWith(published + route), tag + ' must use the published address, found ' + address);
    const image = await fetch(local + new URL(address).pathname + new URL(address).search);
    const bytes = Buffer.from(await image.arrayBuffer());
    assert.equal(image.status, 200, route);
    assert.match(image.headers.get('content-type') || '', /image\/png/, route);
    assert.ok(bytes.length > 10000, route + ' returned ' + bytes.length + ' bytes');
    assert.equal(bytes.subarray(1, 4).toString(), 'PNG', route);
    assert.deepEqual([bytes.readUInt32BE(16), bytes.readUInt32BE(20)], [1200, 630], route);
  }
  assert.match(html, /<link rel="canonical" href="https:\/\/chrisizworski\.com\/national-tools\/platte-crane-live"/);
  assert.match(html, /<title>[^<]* \| Chris Izworski<\/title>/, 'the page title names its maker');
  console.log('Preview images render at the published address.');
} finally {
  server.kill();
}
