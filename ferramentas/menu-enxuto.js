// Deixa o menu do topo só com Início, Blog e Contato e tira do cabeçalho
// os ícones de Facebook/Instagram e o botão de tela cheia.
// Uso: node menu-enxuto.js <pasta-com-os-html>   (pode rodar de novo sem estragar nada)
const fs = require('fs');
const path = require('path');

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
    .replace(/(<script src="\/?script\.js)(")/, '$1?v=20261215$2');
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
