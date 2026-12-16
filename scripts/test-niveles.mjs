
import fs from "node:fs";
import { execFileSync } from "node:child_process";
import { LEVEL_3_CHALLENGES } from "../src/data/level3Data.js";
import { LEVEL_4_CHALLENGES } from "../src/data/level4Data.js";
import { LEVEL_5_CHALLENGES } from "../src/data/level5Data.js";
import { LEVEL_6_CHALLENGES } from "../src/data/bossData.js";
const all = [...LEVEL_3_CHALLENGES, ...LEVEL_4_CHALLENGES, ...LEVEL_5_CHALLENGES, ...LEVEL_6_CHALLENGES];
let fails = 0;
for (const ch of all) {
  const tmp = "tmp-verify.py";
  fs.writeFileSync(tmp, ch.verifyScript);
  let outcome, detail = "";
  try {
    const out = execFileSync("python", [tmp], { encoding: "utf8" });
    outcome = out.trim();
  } catch (e) {
    const err = String(e.stderr || "");
    const lines = err.trim().split("\n").filter(Boolean);
    const last = lines[lines.length - 1] || "";
    outcome = last.split(":")[0].trim();
    detail = " stdout=" + JSON.stringify(String(e.stdout || "").trim());
  }
  const ok = outcome === ch.expectedOutcome;
  if (!ok) fails++;
  console.log(ch.id, ok ? "OK" : "FALLA esperado=" + JSON.stringify(ch.expectedOutcome) + " obtenido=" + JSON.stringify(outcome) + detail);
}
fs.unlinkSync("tmp-verify.py");
console.log(fails === 0 ? "TODOS LOS RETOS VERIFICAN CON PYTHON REAL" : fails + " FALLOS");
process.exit(fails ? 1 : 0);
