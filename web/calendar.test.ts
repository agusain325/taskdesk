import assert from "node:assert/strict";
import { test } from "node:test";
import { dayKey, dayLabel, monthGrid, parseDay, timeOptions } from "./calendar.ts";

test("monthGrid: 6 weeks, Monday first, covers the month", () => {
  const g = monthGrid(new Date(2026, 11, 8)); // December 2026 starts on a Tuesday
  assert.equal(g.length, 42);
  assert.equal(g[0].getDay(), 1);
  assert.equal(dayKey(g[0]), "2026-11-30");
  assert.equal(dayKey(g[1]), "2026-12-01");
});

test("dayLabel: today, tomorrow, yesterday, else a date", () => {
  const now = new Date(2026, 11, 8, 15);
  assert.equal(dayLabel("2026-12-08", now), "Today");
  assert.equal(dayLabel("2026-12-09", now), "Tomorrow");
  assert.equal(dayLabel("2026-12-07", now), "Yesterday");
  assert.match(dayLabel("2026-12-16", now), /16/);
  assert.match(dayLabel("2027-01-05", now), /2027/);
  assert.equal(dayLabel("", now), "");
});

test("timeOptions: half hours, keeps an odd current value", () => {
  const t = timeOptions("");
  assert.equal(t[0], "06:00");
  assert.equal(t.at(-1), "23:30");
  assert.ok(timeOptions("09:15").includes("09:15"));
  assert.equal(timeOptions("09:15").indexOf("09:15"), timeOptions("09:15").indexOf("09:00") + 1);
});

test("parseDay: a real day parses, an impossible or malformed one is null", () => {
  assert.equal(dayKey(parseDay("2026-12-08")!), "2026-12-08");
  assert.equal(dayKey(parseDay("2028-02-29")!), "2028-02-29"); // leap day
  assert.equal(parseDay("2026-02-31"), null);
  assert.equal(parseDay("2026-02-29"), null); // not a leap year
  assert.equal(parseDay("2026-13-01"), null);
  assert.equal(parseDay("2026-00-10"), null);
  assert.equal(parseDay("2026-04-00"), null);
  assert.equal(parseDay("2026-4-1"), null);
  assert.equal(parseDay(""), null);
  assert.equal(dayLabel("2026-02-31", new Date(2026, 11, 8)), "");
});
