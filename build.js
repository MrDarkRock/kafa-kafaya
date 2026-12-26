// Packs the whole game into one HTML file: node build.js
const fs = require('fs'), path = require('path');
const read = (f) => fs.readFileSync(path.join(__dirname, f), 'utf8');
const safe = (s) => s.replace(/<\/script/gi, '<\\/script');
let html = read('index.html');
html = html.replace('<link rel="stylesheet" href="css/style.css">', () => '<style>\n' + read('css/style.css') + '</style>');
html = html.replace(/<script src="([^"]+)"><\/script>/g, (m, f) => (f === 'js/net.js' ? '<script>\n' + safe(read('vendor/peerjs.min.js').replace(/\/\/# sourceMappingURL.*/, '')) + '</script>\n' : '') + '<script>\n' + safe(read(f)) + '</script>');
fs.writeFileSync(path.join(__dirname, 'kafa-kafaya-tek-dosya.html'), html);
console.log('ok', Math.round(html.length / 1024) + ' KB');
