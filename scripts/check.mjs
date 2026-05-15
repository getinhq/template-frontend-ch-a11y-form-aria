import fs from 'fs';
const html = fs.readFileSync('index.html','utf8');
for (const a of ['aria-invalid', 'aria-describedby']) {
  if (!html.includes(a)) { console.error('missing', a); process.exit(1); }
}
console.log('ok');
