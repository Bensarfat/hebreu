/* Ajoute au site assemblé l'icône et le nom affichés quand on met le site sur l'écran d'accueil du téléphone
   (et l'icône de l'onglet du navigateur). Propre au site perso de Benjamin : le site de Maayane n'est pas concerné.
   Utilisation : node icone.js /tmp/index.html */
'use strict';
const fs = require('fs');
const fichier = process.argv[2];
if (!fichier) { console.error('Usage : node icone.js index.html'); process.exit(2); }
const NOM = 'Hébreu ✨';
const balises = [
  '<link rel="icon" type="image/png" sizes="32x32" href="/icons/favicon-32.png">',
  '<link rel="apple-touch-icon" href="/apple-touch-icon.png">',
  '<link rel="manifest" href="/manifest.webmanifest">',
  '<meta name="apple-mobile-web-app-title" content="' + NOM + '">',
  '<meta name="application-name" content="' + NOM + '">',
  '<meta name="theme-color" content="#7457f5">'
].join('\n') + '\n';
let s = fs.readFileSync(fichier, 'utf8');
if (s.includes('rel="apple-touch-icon"')) { console.log('Icône déjà présente.'); process.exit(0); }
const i = s.indexOf('</head>');
if (i < 0) { console.error('</head> introuvable : icône non ajoutée.'); process.exit(1); }
s = s.slice(0, i) + balises + s.slice(i);
fs.writeFileSync(fichier, s);
console.log('Icône et nom « ' + NOM + ' » ajoutés.');
