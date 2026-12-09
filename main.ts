import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "Sorry it's late — I stayed on the phone while my dad read the whole PDF first, in case the printer asked him anything.";

const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
const outputDir =
  fromEnv !== undefined && fromEnv.length > 0 ? fromEnv : "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse + "\n", "utf8");
