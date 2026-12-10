// 500곡의 미리듣기 주소를 previews.json 으로 모읍니다. (GitHub Actions 에서 실행)
import {readFileSync, writeFileSync, existsSync} from 'node:fs';
import {execSync} from 'node:child_process';

const html = readFileSync('index.html', 'utf8');
const songs = [...html.matchAll(/<script type="text\/plain" data-year="\d+">([\s\S]*?)<\/script>/g)]
  .flatMap(m => m[1].trim().split(';').map(row => { const [t, a] = row.trim().split('~'); return {t, a}; }));
// 사이트와 같은 곡 매칭 규칙을 그대로 사용
const logic = html.slice(html.indexOf('const norm='), html.indexOf('const bars='));

const DELAY = Number(process.env.DELAY ?? 3200);
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function call(path, params) {
  for (let i = 0; i < 4; i++) {
    await sleep(DELAY);
    const r = await fetch(`https://itunes.apple.com/${path}?${new URLSearchParams(params)}`);
    if (r.ok) return (await r.json()).results || [];
    console.log('status', r.status);
    await sleep(DELAY * 10 * (i + 1));
  }
  throw new Error('blocked');
}
const find = new Function('myCall', `const cache={};${logic};call=myCall;return find;`)(call);

const db = existsSync('previews.json') ? JSON.parse(readFileSync('previews.json', 'utf8')) : {};
function save(publish) {
  writeFileSync('previews.json', JSON.stringify(db));
  if (!publish || !process.env.GITHUB_ACTIONS) return;
  execSync('git add previews.json && (git diff --cached --quiet || (git commit -m "update previews" && git pull --rebase && git push))', {stdio: 'inherit'});
  try { execSync(`gh api -X POST repos/${process.env.GITHUB_REPOSITORY}/pages/builds`, {stdio: 'ignore'}); } catch {}
}

let done = 0, errors = 0;
const unique = [...new Map(songs.map(s => [s.t + '|' + s.a, s])).values()];
for (const [key, song] of unique.map(s => [s.t + '|' + s.a, s])) {
  if (db[key]) continue;
  try {
    const x = await find(song);
    errors = 0;
    if (x) db[key] = {previewUrl: x.previewUrl, trackName: x.trackName, artistName: x.artistName,
      artworkUrl100: x.artworkUrl100, trackViewUrl: x.trackViewUrl};
  } catch (e) {
    console.log('fail', key, e.message);
    if (++errors >= 5) break;
  }
  if (++done % 20 === 0) console.log(done, 'checked,', Object.keys(db).length, 'saved');
  if (done % 60 === 0) save(true);
}
save(true);
console.log('total', Object.keys(db).length, '/', unique.length);
if (!Object.keys(db).length) process.exit(1);
