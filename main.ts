// The Absurd Clause Contest entry for make.fun.
// Writes a single absurd terms-of-service clause to entry.txt inside the
// output directory. The output directory comes from the
// MAKEFUN_OUTPUT_DIR environment variable, falling back to /output,
// exactly where the grader looks.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The clause: a dispute settled by goldfish counsel. It reads as pure
// legal boilerplate — "shall be deemed to have conceded" — until the
// representatives turn out to be goldfish, and the losing condition is
// an expression a goldfish perpetually wears. One sentence, 193 chars.
const CLAUSE =
  "Section 28.4: In any dispute arising under these Terms, each party shall be represented by a goldfish of its choosing, and the first goldfish to look surprised shall be deemed to have conceded.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });

  // Clear only the contents of the output dir, never the dir itself.
  for (const name of readdirSync(outDir)) {
    rmSync(join(outDir, name), { recursive: true, force: true });
  }

  writeFileSync(join(outDir, "entry.txt"), CLAUSE, "utf8");
}

main();
