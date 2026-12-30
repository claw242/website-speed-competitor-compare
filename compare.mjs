// Free local speed comparison. Created with AI assistance by Loupe & Lettres.
// Usage: CHROME_PATH=/path/to/chrome node compare.mjs <your-url> <competitor-url> [...]
import puppeteer from 'puppeteer-core';
import lighthouse from 'lighthouse';

const RUNS = 3;
const urls = process.argv.slice(2);
const valid = (u) => { try { return ['http:', 'https:'].includes(new URL(u).protocol); } catch { return false; } };
if (urls.length < 2 || !urls.every(valid) || !process.env.CHROME_PATH) {
  console.error('Usage: CHROME_PATH=/path/to/chrome node compare.mjs https://your-site.example https://competitor.example [...]');
  process.exit(1);
}

async function audit(url) {
  let browser;
  try {
    browser = await puppeteer.launch({ executablePath: process.env.CHROME_PATH, pipe: true, headless: true,
      // Only where Chrome cannot start with its sandbox (some Linux containers).
      args: process.env.CHROME_NO_SANDBOX ? ['--no-sandbox', '--disable-dev-shm-usage'] : [] });
    const { lhr } = await lighthouse(url, { onlyCategories: ['performance'], logLevel: 'error' }, undefined, await browser.newPage());
    const score = lhr.categories.performance.score;
    if (lhr.runtimeError?.code || typeof score !== 'number') return null;
    const v = (id) => lhr.audits[id]?.numericValue;
    return { score: Math.round(score * 100), lcp: v('largest-contentful-paint'), tbt: v('total-blocking-time'), cls: v('cumulative-layout-shift') };
  } catch (e) {
    console.error(e.message);
    return null;
  } finally {
    await browser?.close();
  }
}

const pages = [];
for (const url of urls) {
  const runs = [];
  for (let i = 0; i < RUNS; i++) {
    const r = await audit(url);
    if (r) runs.push(r);
  }
  console.error(`${url}: ${runs.length}/${RUNS} runs succeeded`);
  runs.sort((a, b) => a.score - b.score);
  if (runs.length) pages.push({ url, ...runs[Math.floor(runs.length / 2)] });
}
if (!pages.length) process.exit(1);
pages.sort((a, b) => b.score - a.score);
const show = (n, d) => (typeof n === 'number' ? n.toFixed(d) : 'n/a');
console.log('| Rank | Page | Score | Gap to best | LCP (s) | TBT (ms) | CLS |');
console.log('|---|---|---|---|---|---|---|');
for (const p of pages) {
  const rank = 1 + pages.filter((o) => o.score > p.score).length;
  console.log(`| ${rank} | ${p.url.replaceAll('|', '%7C')} | ${p.score} | ${pages[0].score - p.score} | ${show(p.lcp / 1000, 1)} | ${show(p.tbt, 0)} | ${show(p.cls, 3)} |`);
}
