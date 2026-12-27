const font = (name) => async () => (await document.fonts.load(`20px "${name}"`)).length > 0;
const media = (tag, src) => () => new Promise((done) => {
  const e = document.createElement(tag);
  e.onloadedmetadata = () => done(e.duration > 0);
  e.onerror = () => done(false);
  e.preload = 'metadata';
  e.src = src;
});
const files = {
  'Font WOFF2': font('Title Font'), 'Font WOFF': font('Label Font'), 'Font TTF': font('Number Font'), 'Font OTF': font('Note Font'),
  'Sound MP3': media('audio', '/sounds/song.mp3'), 'Sound WAV': media('audio', '/sounds/bell.wav'), 'Sound OGG': media('audio', '/sounds/flute.ogg'), 'Sound M4A': media('audio', '/sounds/piano.m4a'),
  'Video MP4': media('video', '/video/sunrise.mp4'), 'Video WEBM': media('video', '/video/lake.webm'),
  PDF: async () => (await (await fetch('/files/guide.pdf')).text()).startsWith('%PDF'),
};
const line = document.getElementById('line');
const names = Object.keys(files);
let opened = 0;
const failed = [];
function show() {
  const good = opened === names.length;
  line.textContent = `Files opened: ${opened} of ${names.length}. ` + (good ? 'Nothing is missing.' : failed.length ? 'Missing: ' + failed.join(', ') : 'Opening...');
  line.className = good ? 'line good' : 'line';
}
show();
names.forEach((n) => files[n]().catch(() => false).then((ok) => { if (ok) opened++; else failed.push(n); show(); }));
fetch('/api/files').then((r) => r.json()).then((j) => { document.getElementById('server').textContent = `Server check: ${j.real} of ${j.total} files on the server are real files.`; });
document.getElementById('bell').onclick = () => new Audio('/sounds/bell.wav').play();
