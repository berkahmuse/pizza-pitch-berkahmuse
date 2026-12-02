// Pitch the 1 kg High-Protein Pizza — entry for @berkahmuse
// Competition: u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0
//
// Writes one short pitch (1-600 chars) to /output/entry.txt.
// Fully deterministic: the pitch is a fixed string, no randomness,
// no network, no time, no environment input — every run writes
// byte-identical output.
//
// The recipe behind the pitch (weights sum to exactly 1,000 g):
//   300 g self-raising flour      ~30 g protein
//   300 g Greek yoghurt (0%)      ~30 g protein
//   150 g tomato passata          ~ 2 g protein
//   120 g reduced-fat mozzarella  ~30 g protein
//   100 g cooked chicken breast   ~31 g protein
//    30 g pepperoni               ~ 7 g protein
//   -----------------------------------------------
//   1,000 g total                 ~130 g protein
//   => about 32 g protein per quarter-slice serving.

import { mkdirSync, writeFileSync } from "node:fs";

const PITCH =
  "One kilo of pizza, 130 grams of protein — and it still tastes like pizza night, not a diet. " +
  "Start with a dough of 300g self-raising flour and 300g Greek yoghurt: no yeast, no waiting, just knead and roll. " +
  "Spread 150g tomato passata, then 120g mozzarella that actually melts and bubbles, 100g shredded chicken breast and 30g pepperoni for the salty kick. " +
  "Into a home oven at 220°C for 15 minutes until the crust is golden and crisp underneath. " +
  "That is the whole kilo, four generous slices, about 32g of protein each — real food, shop-bought ingredients, one tray, zero compromise. Bake it tonight.";

// Gate (competition.yaml): 1-600 chars, not only whitespace.
if (PITCH.length < 1 || PITCH.length > 600 || PITCH.trim().length === 0) {
  console.error(`pitch fails gate: ${PITCH.length} chars`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");
console.log(`wrote /output/entry.txt (${PITCH.length} characters)`);
