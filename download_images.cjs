const fs = require('fs');
const path = require('path');
const https = require('https');

const materials = JSON.parse(fs.readFileSync('materials.json', 'utf8'));
const extras = JSON.parse(fs.readFileSync('extras.json', 'utf8'));

const outDir = path.join(__dirname, 'imagens_cards');
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

function sanitize(name) {
  return name
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "") // remove accents
    .replace(/[^a-zA-Z0-9_\- ]/g, '')
    .trim()
    .replace(/\s+/g, '_')
    .substring(0, 50);
}

const items = [];

materials.forEach((m, idx) => {
  const url = m.thumbnailUrl;
  const ext = path.extname(new URL(url).pathname) || '.png';
  const filename = `material_${String(idx + 1).padStart(2, '0')}_id${m.id}_${sanitize(m.title)}${ext}`;
  items.push({ url, filename, title: m.title });
});

extras.forEach((e, idx) => {
  const url = e.imageUrl;
  const ext = path.extname(new URL(url).pathname) || '.png';
  const filename = `extra_${String(idx + 1).padStart(2, '0')}_${sanitize(e.title)}${ext}`;
  items.push({ url, filename, title: e.title });
});

console.log(`Total images to download: ${items.length}`);

function download(item) {
  return new Promise((resolve) => {
    const dest = path.join(outDir, item.filename);
    const file = fs.createWriteStream(dest);
    https.get(item.url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        https.get(res.headers.location, (redirectRes) => {
          redirectRes.pipe(file);
          file.on('finish', () => { file.close(); resolve({ success: true, item }); });
        }).on('error', (err) => {
          fs.unlink(dest, () => {});
          resolve({ success: false, item, error: err.message });
        });
      } else if (res.statusCode === 200) {
        res.pipe(file);
        file.on('finish', () => { file.close(); resolve({ success: true, item }); });
      } else {
        fs.unlink(dest, () => {});
        resolve({ success: false, item, error: `HTTP ${res.statusCode}` });
      }
    }).on('error', (err) => {
      fs.unlink(dest, () => {});
      resolve({ success: false, item, error: err.message });
    });
  });
}

async function run() {
  let done = 0;
  for (let i = 0; i < items.length; i += 5) {
    const chunk = items.slice(i, i + 5);
    const results = await Promise.all(chunk.map(download));
    results.forEach(r => {
      if (r.success) {
        done++;
      } else {
        console.error(`Failed: ${r.item.filename} (${r.error})`);
      }
    });
  }
  console.log(`Finished downloading ${done}/${items.length} images.`);
}

run();
