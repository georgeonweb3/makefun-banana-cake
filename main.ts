// One Pound, One Perfect Banana Cake — make.fun program/v1 entry (Node 22).
// Gate: /output/entry.txt UTF-8, 1-1000 characters. Spec: one pound EACH of flour, butter,
// sugar, eggs and very ripe bananas, amounts in pounds and grams, steps with times and
// temperatures, two variations, three fail-proof tips.
// Writes the recipe to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output).

import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `One Pound, One Perfect Banana Cake
Warm banana through the house, crackling gold top, crumb clings to the knife.
454g (1 lb) each: very ripe bananas (peeled, black), soft butter, sugar, eggs (9 large, shelled), flour. + 2 tsp baking powder, 1 tsp salt, 2 tsp vanilla, 1 tsp cinnamon.
1) Oven 325°F/165°C. Grease + line a 9x5-in loaf pan. 2) Mash bananas coarse; chunks bake into banana pockets. 3) Beat butter + sugar 3 min, pale + fluffy — the lift. 4) Eggs in one at a time. 5) Fold in flour, baking powder, salt, cinnamon, banana, vanilla; stop at last streak. 6) Bake 65-75 min; foil tent at 40. Skewer: moist crumbs, not wet batter = done. 7) Cool 15 min in pan; wrap once cool.
Variations: (1) Brown-butter walnut — 100g toasted walnuts, brown-butter glaze; (2) Chocolate — swap 50g flour for cocoa, 100g chocolate chips.
Tips: moist crumb — black peels, moist crumbs over the clock; even rise — room-temperature eggs blend smooth; banana flavour — overnight wrap, day two, twice the banana.`;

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
