// One Pound, One Perfect Banana Cake — make.fun program/v1 entry (Node 22).
// Gate: /output/entry.txt UTF-8, 1-1000 characters. Spec: one pound EACH of flour, butter,
// sugar, eggs and very ripe bananas, amounts in pounds and grams, steps with times and
// temperatures, two variations, three fail-proof tips.
// Writes the recipe to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output).

import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `One Pound, One Perfect Banana Cake
454g (1 lb) each: very ripe bananas (peeled), soft butter, sugar, eggs (about 8 large), plain flour. Plus 2 tsp baking powder, 1 tsp salt, 2 tsp vanilla, 1 tsp cinnamon.
Heat oven to 325°F/165°C; grease and line a 9x5-in loaf pan. Mash bananas coarse, leaving pea-size chunks. Beat butter and sugar 3 minutes till pale and fluffy. Beat eggs in one at a time. Fold in flour, baking powder, salt and cinnamon, then banana and vanilla; stop at the last flour streak. Bake 65-75 minutes, foil tent at 40; done when a skewer comes out with moist crumbs. Cool 15 minutes in the pan. Deep-gold crust, silky crumb, warm banana in every bite.
Variations: (1) fold in 100g toasted walnuts, finish with a brown-butter glaze; (2) swap 50g flour for cocoa and fold in 100g chocolate chips.
Tips: moist crumb — black-speckled bananas, never overbake; even rise — room-temperature eggs, centre shelf; banana flavour — wrap and rest overnight, day two tastes twice as banana.`;

const MAX_CHARS = 1000;

function checkGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > MAX_CHARS) throw new Error(`gate: ${chars} characters, must be 1..${MAX_CHARS}`);
  if (text.trim().length === 0) throw new Error("gate: text is only whitespace");
  const must = ["454g (1 lb) each", "325°F/165°C", "Variations:", "Tips:"];
  for (const m of must) if (!text.includes(m)) throw new Error(`gate: missing ${m}`);
}

function main(): void {
  checkGate(ENTRY);
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  const file = join(dir, "entry.txt");
  const tmp = join(dir, ".entry.txt.tmp");
  writeFileSync(tmp, ENTRY, "utf8");
  renameSync(tmp, file);
  const written = readFileSync(file, "utf8");
  if (written !== ENTRY) throw new Error("verify: entry.txt mismatch");
  checkGate(written);
}

main();
