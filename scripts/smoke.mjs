/**
 * Golden smoke checks against pinned @nhatnguyet/fengshui.
 * Run: npm install && npm run smoke
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  lifeGua,
  flyingStarChart,
  periodOf,
  ENGINE_VERSION,
} from "@nhatnguyet/fengshui";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

function assert(cond, msg) {
  if (!cond) throw new Error(msg);
}

function loadJson(rel) {
  return JSON.parse(readFileSync(join(root, rel), "utf8"));
}

const lifeFixture = loadJson("tests/fixtures/life-gua.json");
const chartFixture = loadJson("tests/fixtures/period-9-wu.json");

assert(ENGINE_VERSION === lifeFixture.engineVersion, `engine ${ENGINE_VERSION} != fixture`);

for (const c of lifeFixture.cases) {
  const g = lifeGua(c.birth, c.gender, { lang: "vi" });
  assert(g.yearBoundary === "lunar-new-year", `${c.birth}: year boundary`);
  assert(g.number === c.number, `${c.birth}/${c.gender}: number ${g.number} != ${c.number}`);
  assert(g.trigram.id === c.trigramId, `${c.birth}: trigram`);
  assert(g.group === c.group, `${c.birth}: group`);
  assert(g.lunarYear === c.lunarYear, `${c.birth}: lunarYear`);
  assert(g.directions.length === 8, `${c.birth}: need 8 directions`);
  const fav = g.directions.filter((d) => d.favorable);
  const bad = g.directions.filter((d) => !d.favorable);
  assert(fav.length === 4 && bad.length === 4, `${c.birth}: 4 tốt / 4 xấu`);
  if (c.hasNote) assert(Boolean(g.note), `${c.birth}: expected pre-Tết note`);
}

const input = chartFixture.input;
const chart = flyingStarChart(input, { lang: "vi" });
const exp = chartFixture.expect;
assert(chart.pattern === exp.pattern, `pattern ${chart.pattern}`);
assert(chart.sitting.id === exp.sittingId, "sitting mountain");
assert(chart.facing.id === exp.facingId, "facing mountain");
assert(chart.sittingPalace === exp.sittingPalace, "sitting palace");
assert(chart.facingPalace === exp.facingPalace, "facing palace");

for (const p of exp.palaces) {
  const got = chart.palaces.find((x) => x.palace === p.palace);
  assert(got, `missing palace ${p.palace}`);
  assert(got.base === p.base, `palace ${p.palace} base`);
  assert(got.mountain === p.mountain, `palace ${p.palace} mountain`);
  assert(got.facing === p.facing, `palace ${p.palace} facing`);
}

const period = periodOf(2026);
assert(period.period === 9, "2026 should be period 9");
assert(period.from === 2024 && period.to === 2043, "period 9 range");

console.log("smoke ok", {
  engine: ENGINE_VERSION,
  lifeGuaCases: lifeFixture.cases.length,
  period9Facing: input.facing,
  pattern: chart.pattern,
  period2026: period.period,
});
