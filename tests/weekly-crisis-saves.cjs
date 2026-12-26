const assert = require("assert");
const fs = require("fs");
const vm = require("vm");

const html = fs.readFileSync("index.html", "utf8");
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
const mainScript = scripts.find(s => s.includes("function migrateCareerSave"));
assert(mainScript, "Main game script not found in index.html");

const noop = () => {};
const makeEl = () => ({
  innerHTML: "", textContent: "", value: "", scrollTop: 0,
  classList: { add: noop, remove: noop, toggle: noop, contains: () => false },
  style: { setProperty: noop },
  addEventListener: noop, removeEventListener: noop,
  querySelectorAll: () => [], querySelector: () => null, closest: () => null
});
const ctx = vm.createContext({
  console, Math, Date, JSON, Array, Object, Number, String, Boolean, RegExp, Set, Map, WeakSet, Error, TypeError,
  parseInt, parseFloat, isNaN, isFinite,
  localStorage: { getItem: () => null, setItem: noop, removeItem: noop },
  document: {
    getElementById: makeEl, querySelector: makeEl, querySelectorAll: () => [],
    documentElement: { setAttribute: noop, style: { setProperty: noop } }
  },
  window: { addEventListener: noop, scrollTo: noop, confirm: () => true },
  confirm: () => true,
  navigator: {}
});
vm.runInContext(mainScript, ctx);

// 1. 3-client starting roster & Tier 4 HQ config
const fresh = ctx.defaultState();
const startingSigned = fresh.prospects.filter(p => p.signed);
assert.strictEqual(startingSigned.length, 3, "New careers should start with 3 signed clients");
assert.strictEqual(fresh.onboardingDismissed, false, "Onboarding hint should start visible on new careers");
assert.strictEqual(ctx.getHqConfig(4).name, "Global Sports Empire", "Tier 4 HQ should be Global Sports Empire");
assert.strictEqual(ctx.getHqConfig(4).maxClients, 15, "Tier 4 HQ should unlock 15 roster slots");

// 2. Legacy save migration (missing weeklyLog, suspendedWeeks, onboardingDismissed, legacy college)
const legacy = {
  schemaVersion: 5, started: true, agencyName: "Legacy Agency", year: 2, monthIdx: 1, day: 10, capital: 42000,
  staff: [], inbox: [],
  prospects: [{ id: "leg-1", name: "Test Athlete", pos: "QB", stage: "College", team: "Texas Longhorns", grade: 84, signed: true, trust: 75 }]
};
const migrated = ctx.migrateCareerSave(legacy);
assert(Array.isArray(migrated.prospects[0].weeklyLog), "weeklyLog must auto-initialize to []");
assert.strictEqual(migrated.prospects[0].suspendedWeeks, 0, "suspendedWeeks must auto-initialize to 0");
assert.strictEqual(migrated.onboardingDismissed, true, "onboardingDismissed should default true for already-started saves");
assert.strictEqual(migrated.prospects[0].team, "Ozark State", "Legacy college name should migrate");

// 3. Season milestone strip
const strip = ctx.renderSeasonMilestoneStrip();
assert(strip.includes("seasonMilestoneStrip"), "Strip must mount #seasonMilestoneStrip");
assert(strip.includes("Pre-Draft Prep") && strip.includes("Week 1 Kickoff"), "Strip must span Jan 15 to Sep 7");

// 4. Legal/Suspension crisis modal, sponsor fallout, and suspendedWeeks blocking weekly stats
const state = vm.runInContext("state", ctx);
const client = state.prospects.find(p => p.signed);
assert(client, "Expected a signed client in default state");
client.sponsors = ["Gridiron Hydration"];
client.trust = 80;
const opened = ctx.openLegalCrisisModal(client.id, "suspension");
assert.strictEqual(opened, true, "Crisis modal should open for signed client");
ctx.resolveLegalCrisisChoice("distance");
assert(client.suspendedWeeks >= 2, "Distancing on suspension crisis should apply pending suspension weeks");
assert.strictEqual(client.sponsors.length, 0, "Distancing should drop active sponsor");
assert(client.trust < 80, "Distancing should reduce client trust");

const weeksBefore = client.suspendedWeeks;
state.monthIdx = 8; state.day = 14;
ctx.runSundayGameWeekPulse();
assert.strictEqual(client.suspendedWeeks, weeksBefore - 1, "suspendedWeeks must decrement each game week");
assert.strictEqual(client.weeklyLog[0].status, "Suspended", "Suspended client must log Suspended entry");
assert.strictEqual(client.weeklyLog[0].grade, "—", "Suspended client must not log a letter grade");

// 5. 14-day cooldown on hostClientCheckIn
client.trust = 60;
state.capital = 50000;
ctx.hostClientCheckIn(client.id);
const trustAfterFirst = client.trust;
assert.strictEqual(trustAfterFirst, 69, "First check-in should grant +9 trust");
ctx.hostClientCheckIn(client.id);
assert.strictEqual(client.trust, trustAfterFirst, "Second same-day check-in must be blocked by 14-day cooldown");

console.log("PASS: 3-client start, Tier 4 HQ, legacy save migration, milestone strip, legal crisis & sponsor fallout, suspendedWeeks, and check-in cooldown");
