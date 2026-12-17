import fs from 'node:fs';

// Exactly three short steps to rescue the clean top layer of burnt rice.
const entry = [
  '1. Scoop only the clean top layer into a fresh bowl, stopping well above the dark crust; never scrape or stir the bottom.',
  '2. Cover and rest it 5 minutes with a slice of white bread on top to absorb smoky odor, then remove the bread.',
  '3. Fluff gently with a fork and serve; if still smoky, steam 2 minutes in a colander over fresh water, adding no water to the rice.',
  '',
].join('\n');

fs.mkdirSync('/output', { recursive: true });
fs.writeFileSync('/output/entry.txt', entry);
console.log('Wrote /output/entry.txt with 3 steps');
