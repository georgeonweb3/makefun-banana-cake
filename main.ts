// One Pound, One Perfect Banana Cake — make.fun program/v1 entry (Node 22).
// Classic pound-measured banana cake: delicious first, beginner-clear, strong variations + tips.
// Writes the recipe to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output).

import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `One Pound, One Perfect Banana Cake

This is the banana cake that makes people close their eyes at the first bite: a deep golden crust that crackles faintly under the knife, a crumb so moist it almost melts, and pockets of real banana threaded through warm cinnamon and brown sugar. It is built on the old pound-cake idea — everything weighed, nothing fussy — so a beginner who can stir can bake it perfectly the first time. The secret is patience in two places: bananas ripe enough to perfume the whole kitchen, and a cake left to rest overnight, when the flavor turns from good to unforgettable.

Ingredients (measured in pounds, the way it was always done):
- 1 lb very ripe bananas, peeled (about 4 medium; peels heavily speckled to nearly black — this is where the flavor lives)
- 1/2 lb unsalted butter (2 sticks), soft enough to dent with a finger
- 3/4 lb sugar: half white, half brown, for a caramel-dark crumb
- 4 large eggs (about 1/2 lb in the shell), at room temperature
- 3/4 lb all-purpose flour (about 2 3/4 cups, spooned and leveled)
- 2 teaspoons baking soda
- 1 teaspoon fine salt
- 1 teaspoon cinnamon and 1/2 teaspoon nutmeg
- 1/4 lb sour cream or plain yogurt (about 1/2 cup) — the moisture insurance
- 2 teaspoons vanilla extract

Method:
1. Heat the oven to 325°F (165°C). Grease a 9x5-inch loaf pan and line it with a strip of parchment so the cake lifts out cleanly.
2. Mash the bananas in a bowl with a fork until mostly smooth but with a few pea-sized chunks left. Those chunks bake into soft pockets of banana. Stir in the sour cream and vanilla.
3. In a big bowl, beat the butter and both sugars for a full 3 minutes, until pale, fluffy, and smelling faintly of caramel. Do not rush this — it is where the cake gets its lift.
4. Beat in the eggs one at a time, letting each disappear before adding the next. If it looks slightly curdled, do not worry; the flour will bring it back.
5. Whisk the flour, baking soda, salt, cinnamon, and nutmeg together. Fold it into the butter mixture in three additions, alternating with the banana mixture, and stop the moment the last streak of flour vanishes. Overmixing makes tunnels; a few small lumps are fine.
6. Rest the batter 10 minutes while the oven finishes heating. This short rest hydrates the flour and gives a more even, tender crumb.
7. Scrape into the pan, smooth the top, and bake 60 to 70 minutes. At 40 minutes, lay a loose tent of foil over the top so the crust turns deep gold, not dark brown. The cake is done when a toothpick in the center comes out with a few moist crumbs clinging to it — not wet batter, not bone dry.
8. Cool 15 minutes in the pan, then lift out onto a rack. Slice warm if you cannot wait (nobody blames you), but know this: wrapped tight and left overnight, the banana flavor deepens, the crumb sets silky, and day two is the best slice of all.

Variations worth baking:
- Toasted walnut: fold in 1/4 lb chopped walnuts, toasted 8 minutes, and finish with a brown-butter glaze (2 tablespoons browned butter whisked with 1/4 lb powdered sugar and a splash of milk).
- Chocolate chip: fold in 1/4 lb dark chocolate chips and a tablespoon of cocoa nibs for crunch; the banana turns almost fudgy against the chocolate.
- Rum raisin: soak 1/4 lb raisins in 3 tablespoons dark rum for 30 minutes, drain, fold in. Grown-up, warm, and wonderful toasted.
- Coconut lime: swap the sour cream for coconut yogurt, add the zest of 2 limes, and shower the top with toasted coconut before baking.

Tips that guarantee success:
- Ripeness is everything. Yellow bananas make a bland cake. Wait for black speckles, or freeze overripe bananas whole; thaw in a bowl and use every drop of the liquid that escapes — it is pure banana flavor.
- Weighing beats measuring cups. A pound is a pound; a scooped cup of flour can swing by a quarter. If you have a scale, trust it.
- Room-temperature eggs and soft butter blend smoothly; cold eggs can seize the butter and cost you height. Ten minutes in warm water fixes cold eggs.
- Storage: wrap the cooled cake tightly; it keeps 3 days on the counter and improves on day two. Slice and freeze up to 3 months; toast slices straight from frozen and butter them hot.
- Rescue a dry slice: 10 seconds in the microwave and a knob of butter brings it back to life.`;

function checkGate(text: string): void {
  if (text.trim().length === 0) throw new Error("gate: empty entry");
  const bytes = new TextEncoder().encode(text).length;
  if (bytes > 64000) throw new Error(`gate: entry too large (${bytes} bytes)`);
  const must = ["1 lb very ripe bananas", "Variations", "Tips that guarantee success"];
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
