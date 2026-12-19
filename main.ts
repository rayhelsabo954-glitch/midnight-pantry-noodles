// Midnight Pantry Rescue — one recipe card to /output/entry.txt.
// Dish: chili-peanut pantry noodles. Every ingredient is shelf-stable
// (dried noodles, peanut butter, soy, vinegar, chili crisp, sugar),
// so a tired cook needs no shop trip and no fresh anything. The card
// leads with the sauce ratio 3:2:1:1:1 so it can be scaled from
// memory, then a four-step method that reuses one pot and the bowl
// you eat from. Judged on usefulness, clarity and flavour, so the
// flavour arc (salty, sour, sweet, heat) is named explicitly and
// the pro tip guards the one failure mode: drowning the sauce.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const card = [
  "Midnight Chili-Peanut Noodles (serves 1, 8 min, one pot)",
  "Sauce, ratio 3:2:1:1:1 — 3 tbsp peanut butter, 2 tbsp soy, 1 tbsp rice/black vinegar, 1 tbsp chili crisp (or 1 tsp flakes + 1 tbsp oil), 1 tsp sugar; plus 1 tsp sesame oil, 1/2 tsp garlic powder.",
  "Also: 100 g spaghetti or instant noodles, 1 tbsp oil, optional can of tuna or frozen peas.",
  "1. Boil noodles in salted water until just shy of done; save a mug (250 ml) of starchy water before draining.",
  "2. Meanwhile whisk sauce in your eating bowl with 3 tbsp hot noodle water until glossy, like thin honey.",
  "3. In the empty pot on medium, toss noodles, oil and sauce 60-90 seconds until strands shine and cling; splash in water 1 tbsp at a time if it tightens.",
  "4. Fold in tuna or peas for the last 30 seconds. Taste: salty, sour, sweet, heat last.",
  "Pro tip: add water a spoon at a time, never all at once — this sauce goes from glue to soup in one splash; glossy-clingy is the whole dish.",
].join("\n");

const chars = [...card].length;
if (chars < 600 || chars > 950) {
  throw new Error(`recipe card out of bounds: ${chars} chars (target 600-950, cap 1000)`);
}
if (!card.includes("\n")) {
  throw new Error("card must run across several lines");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, card + "\n", { encoding: "utf8", mode: 0o644 });
chmodSync(outFile, 0o644); // grader reads /output as another user
console.log(card);
console.log(`${chars} chars, ${card.split("\n").length} lines`);
