import { mkdirSync, writeFileSync } from "node:fs";

const OUT = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const LIMIT = 140;

const pitch =
  "UNDERTOW: you are the tide. Twice a day you rise, steal one thing from a fishing town, and wash up something it never lost.";

const n = [...pitch].length;
if (n < 1 || n > LIMIT) throw new Error(`pitch is ${n} characters, limit ${LIMIT}`);

mkdirSync(OUT, { recursive: true });
writeFileSync(`${OUT}/entry.txt`, pitch);
console.log(n, pitch);
