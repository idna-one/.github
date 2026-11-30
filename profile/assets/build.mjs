// Erzeugt den Avatar der Organisation und die Vorschaubilder (Social Preview) der Repos.
//
//   NODE_PATH=<Ordner node_modules mit sharp> node profile/assets/build.mjs
//
// Ergebnis:
//   profile/assets/avatar.svg + avatar.png                 1024 × 1024, Avatar der Organisation
//   profile/assets/social/<repo>.svg + <repo>.png          1280 × 640, Vorschaubild je Repo
//
// Die SVG-Dateien sind die Quellen und eigenständig (Logos als data-URI eingebettet).
// Hochgeladen werden die PNGs über die Weboberfläche von GitHub.
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const sharp = require('sharp');

const dir = dirname(fileURLToPath(import.meta.url));
const read = (f) => readFileSync(join(dir, f), 'utf8');
const dataUri = (svg) => `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Marke: Blau wie das Logo IDNA One (Design-Werte @idna-one/ui)
const BLUE_DARK = '#0a6aa8';
const BLUE = '#1a8fd6';
const FONT = "'Helvetica Neue', Helvetica, Arial, sans-serif";

const icon = read('idna-one-icon.svg');
const wordmarkWhite = read('idna-one-hell.svg').replace('fill="#1a8fd6"', 'fill="#ffffff"');
// Nur das weiße Zeichen „ID“ aus dem Symbol, ohne die blaue Fläche (als Wasserzeichen)
const markOnly = icon.replace(/<rect[^>]*\/>/, '');
const products = ['card', 'invite', 'fuel', 'seller', 'store'];

// ---------- Avatar ----------
const avatar = `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024">
  <rect width="1024" height="1024" fill="#ffffff"/>
  <image href="${dataUri(icon)}" x="152" y="152" width="720" height="720"/>
</svg>
`;

// ---------- Vorschaubilder ----------
const repos = [
  { name: '.github', title: 'Software, die man gerne teilt.', lines: ['Ein Konto für alle IDNA-Produkte.', 'Gehostet in Deutschland, ohne Tracking.'], icons: true, titleSize: 76 },
  { name: 'idna-core', title: 'idna-core', lines: ['Core, Plugin-SDK und Werkzeug', 'der Plattform IDNA One'], icons: true },
  { name: 'idna-docs', title: 'idna-docs', lines: ['Konzept, Lastenheft und Entscheidungen', 'der Plattform IDNA One'] },
  { name: 'ci', title: 'ci', lines: ['Gemeinsame CI-Bausteine', 'der IDNA-Repos'] },
];

function social({ title, lines, icons, titleSize = 104 }) {
  const iconRow = icons
    ? products.map((p, i) => `  <image href="${dataUri(read(`products/${p}.svg`))}" x="${96 + i * 84}" y="486" width="64" height="64"/>`).join('\n')
    : '';
  const text = lines.map((l, i) => `<tspan x="96" dy="${i ? 50 : 0}">${esc(l)}</tspan>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="640" viewBox="0 0 1280 640">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${BLUE_DARK}"/>
      <stop offset="1" stop-color="${BLUE}"/>
    </linearGradient>
  </defs>
  <rect width="1280" height="640" fill="url(#bg)"/>
  <image href="${dataUri(markOnly)}" x="760" y="80" width="560" height="560" opacity="0.10"/>
  <image href="${dataUri(wordmarkWhite)}" x="96" y="84" width="420" height="55"/>
  <text x="96" y="${icons ? 300 : 330}" font-family="${FONT}" font-size="${titleSize}" font-weight="700" fill="#ffffff">${esc(title)}</text>
  <text x="96" y="${icons ? 370 : 400}" font-family="${FONT}" font-size="38" fill="#ffffff" fill-opacity="0.9">${text}</text>
${iconRow}
  <text x="1184" y="${icons ? 530 : 556}" text-anchor="end" font-family="${FONT}" font-size="30" font-weight="500" fill="#ffffff" fill-opacity="0.9">idna-one.de</text>
</svg>
`;
}

async function render(svgFile, pngFile) {
  await sharp(join(dir, svgFile), { density: 72 }).png().toFile(join(dir, pngFile));
  console.log(pngFile);
}

writeFileSync(join(dir, 'avatar.svg'), avatar);
await render('avatar.svg', 'avatar.png');
for (const r of repos) {
  writeFileSync(join(dir, `social/${r.name}.svg`), social(r));
  await render(`social/${r.name}.svg`, `social/${r.name}.png`);
}
