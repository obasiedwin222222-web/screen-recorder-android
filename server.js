const http = require('http');
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, 'public');
const types = {
  html: 'text/html; charset=utf-8', css: 'text/css', js: 'text/javascript', jpg: 'image/jpeg',
  woff2: 'font/woff2', woff: 'font/woff', ttf: 'font/ttf', otf: 'font/otf',
  mp3: 'audio/mpeg', wav: 'audio/wav', ogg: 'audio/ogg', m4a: 'audio/mp4',
  mp4: 'video/mp4', webm: 'video/webm', pdf: 'application/pdf',
};
// The first bytes of a real file of each type. An address saved as text does not pass.
const start = {
  woff2: /^wOF2/, woff: /^wOFF/, ttf: /^\x00\x01\x00\x00/, otf: /^OTTO/, mp3: /^(ID3|\xff[\xe0-\xff])/, wav: /^RIFF/,
  ogg: /^OggS/, m4a: /^....ftyp/s, mp4: /^....ftyp/s, webm: /^\x1a\x45\xdf\xa3/, pdf: /^%PDF/, jpg: /^\xff\xd8/,
};
const ext = (f) => path.extname(f).slice(1);

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]));
}

http.createServer((req, res) => {
  const url = decodeURIComponent(req.url.split('?')[0]);
  if (url === '/api/files') {
    const all = walk(root).filter((f) => start[ext(f)]);
    const real = all.filter((f) => start[ext(f)].test(fs.readFileSync(f).toString('latin1', 0, 12)));
    res.setHeader('content-type', 'application/json');
    return res.end(JSON.stringify({ total: all.length, real: real.length }));
  }
  const file = path.join(root, url === '/' ? 'index.html' : url);
  if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    res.statusCode = 404;
    return res.end('Not found');
  }
  const size = fs.statSync(file).size;
  res.setHeader('content-type', types[ext(file)] || 'application/octet-stream');
  res.setHeader('accept-ranges', 'bytes');
  // Phones ask for a sound or a video in parts.
  const part = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range || '');
  if (part && Number(part[1]) < size) {
    const from = Number(part[1]);
    const to = part[2] ? Math.min(Number(part[2]), size - 1) : size - 1;
    res.writeHead(206, { 'content-range': `bytes ${from}-${to}/${size}`, 'content-length': to - from + 1 });
    return fs.createReadStream(file, { start: from, end: to }).pipe(res);
  }
  res.setHeader('content-length', size);
  fs.createReadStream(file).pipe(res);
}).listen(process.env.PORT || 80, '0.0.0.0');
