// Deixa o menu do topo só com Início, Blog e Contato (em botões grandes e em negrito) e tira do cabeçalho
// os ícones de Facebook/Instagram e o botão de tela cheia.
// Uso: node menu-enxuto.js <pasta-com-os-html>   (pode rodar de novo sem estragar nada)
const fs = require('fs');
const path = require('path');

// Visual do menu: letras maiores, negrito e botões em formato de pílula (Contato em destaque).
const ESTILO = '<style id="menu-destaque">' +
  'header nav#menu{gap:10px;align-items:center}' +
  'header nav#menu a{font-size:18px;font-weight:800;line-height:1.1;color:#173e4d;background:#e6f2ee;border:2px solid #cfe5de;padding:11px 22px;border-radius:999px;transition:background .15s,color .15s,border-color .15s,transform .15s}' +
  'header nav#menu a:hover,header nav#menu a:focus-visible{background:#1f6f66;border-color:#1f6f66;color:#fff;transform:translateY(-1px)}' +
  'header nav#menu a[href$="#contato"]{background:#1f6f66;border-color:#1f6f66;color:#fff}' +
  'header nav#menu a[href$="#contato"]:hover,header nav#menu a[href$="#contato"]:focus-visible{background:#16524c;border-color:#16524c}' +
  '@media(max-width:760px){header .menu-button{display:none!important}header nav#menu{display:flex!important;flex-direction:row;justify-content:center;order:5;flex-basis:100%;margin:0;padding:4px 0 0;gap:8px}header nav#menu a{flex:1 1 auto;text-align:center;font-size:16px;padding:10px 14px}}' +
  '</style>';
const RE_ESTILO = /<style id="menu-destaque">.*?<\/style>/s;

function ajustar(h) {
  const nav = h.match(/<nav id="menu"[^>]*>(.*?)<\/nav>/s);
  if (!nav) return null;
  const link = t => { const m = nav[1].match(new RegExp('<a href="([^"]*)"[^>]*>' + t + '</a>')); return m && m[1]; };
  const inicio = link('Início'), contato = link('Contato');
  if (!inicio || !contato) return null;
  const blog = link('Blog') || '/blog/';
  const novo = '<nav id="menu" aria-label="Menu principal"><a href="' + inicio + '">Início</a><a href="' + blog + '">Blog</a><a href="' + contato + '">Contato</a></nav>';
  return h.replace(nav[0], () => novo)
    .replace(/<a class="fb-head"[^>]*>.*?<\/a>/s, '')
    .replace(/<a class="ig-head"[^>]*>.*?<\/a>/s, '')
    .replace(/<button class="fullscreen"[^>]*>.*?<\/button>/s, '')
    .replace(/(<script src="\/?script\.js)(")/, '$1?v=20261215$2')
    .replace(RE_ESTILO, '')
    .replace('</head>', () => ESTILO + '</head>');
}

function aplicar(dir) {
  const r = { alteradas: 0, iguais: 0, semMenu: [] };
  (function w(d) {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, e.name);
      if (e.isDirectory()) { if (e.name !== 'assets') w(p); continue; }
      if (!e.name.endsWith('.html')) continue;
      const h = fs.readFileSync(p, 'utf8');
      const n = ajustar(h);
      if (n === null) { r.semMenu.push(path.relative(dir, p)); continue; }
      if (n === h) { r.iguais++; continue; }
      fs.writeFileSync(p, n); r.alteradas++;
    }
  })(dir);
  return r;
}

module.exports = { aplicar };

if (require.main === module) {
  const dir = process.argv[2];
  if (!dir) { console.error('Informe a pasta: node menu-enxuto.js <pasta>'); process.exit(1); }
  const r = aplicar(dir);
  console.log('alteradas:', r.alteradas, '| já estavam certas:', r.iguais, '| sem menu reconhecido:', r.semMenu.length);
  r.semMenu.forEach(f => console.log('  sem menu:', f));
}
