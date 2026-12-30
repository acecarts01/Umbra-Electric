import fs from 'node:fs';
const FILE = new URL('../src/data/posts.json', import.meta.url);
let s = fs.readFileSync(FILE, 'utf8');
const FIXES = [
  ['With on 72v electric dirt bikes, voltage', 'With 72v electric dirt bikes, the short version is that voltage'],
  ['and adjusts insulation', 'and adjust insulation'],
  ['for beginners for a first-time buyer is not', 'for beginners is not'],
  ['What is the best electric dirt bike for beginners for a first-time buyer?', 'What is the best electric dirt bike for beginners buying their first bike?'],
  ['for beginners for most first-time buyers balances', 'for beginners usually balances'],
  ['for beginners for you balances', 'for beginners, in your case, balances'],
  ['The best electric dirt bikes 2026 has are a mix', 'The best electric dirt bikes 2026 has to offer are a mix'],
  ['A group of crossover electric dirt bikes for youth riders exists specifically', 'Crossover electric dirt bikes for youth riders exist specifically'],
  ['Dirt bike weight limit comes from', 'A dirt bike weight limit comes from'],
];
for (const [from, to] of FIXES) {
  if (!s.includes(from)) { console.error(`no match: ${from}`); continue; }
  s = s.split(from).join(to);
}
fs.writeFileSync(FILE, s);
