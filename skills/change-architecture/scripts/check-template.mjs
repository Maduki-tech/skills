#!/usr/bin/env node
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const here = dirname(fileURLToPath(import.meta.url));
const templatePath = resolve(here, "../assets/report-template.html");
const template = readFileSync(templatePath, "utf8");

const placeholderMatches = template.match(/__REPORT_DATA__/g) || [];
assert.equal(placeholderMatches.length, 1, "Expected exactly one __REPORT_DATA__ placeholder");

const sampleReport = {
  title: "Sample change",
  repo: "sample-repo",
  summary: "Short summary.",
  risk: "Medium",
  reversibility: "Easy",
  graph: {
    layers: ["Core", "Messaging", "Data"],
    nodes: [
      { id: "Service", layer: 0, status: "Rewired", sublabel: "Service.ts" },
      { id: "Bus", layer: 1, status: "Added", sublabel: "Bus.ts" },
      { id: "Repo", layer: 2, status: "Unchanged", sublabel: "Repo.ts" },
    ],
    edges: [
      { from: "Service", to: "Repo", label: "save()", status: "Removed" },
      { from: "Service", to: "Bus", label: "emit()", status: "Added" },
      { from: "Bus", to: "Repo", label: "persist()", status: "Added" },
    ],
  },
  components: [
    {
      name: "Service",
      path: "src/Service.ts",
      status: "Rewired",
      currentRole: "Calls repo",
      change: "Publishes event",
      impact: "Decouples callers",
    },
  ],
  tradeoffs: {
    save: [{ title: "Less coupling", detail: "Drops direct import." }],
    leaveBehind: [{ title: "Direct trace", detail: "Requires reading bus wiring." }],
    better: [{ title: "Isolated failures", detail: "Errors stay contained." }],
    worse: [{ title: "Indirection", detail: "Extra abstraction layer." }],
  },
  migrationSteps: ["Add bus", "Rewire service"],
  decisions: [{ question: "Keep sync audit?", options: "Direct call vs. bus subscriber" }],
  recommendation: "Proceed incrementally.",
};

const rendered = template.replace("__REPORT_DATA__", JSON.stringify(sampleReport));
assert.ok(!rendered.includes("__REPORT_DATA__"), "Placeholder should be replaced");

for (const token of [
  'id="app"',
  'id="lightbox"',
  'id="diff-svg"',
  'id="graph-mode"',
  'id="graph-inspector"',
  "data-expand",
  "data-comp-filter",
  "buildGraphSvgMarkup",
  "highlightComponent",
  "migrationSteps",
  "decisions",
]) {
  assert.ok(rendered.includes(token), `Missing expected template token: ${token}`);
}
assert.ok(!rendered.includes("mermaid"), "Report template should not reference Mermaid");

const scriptRegex = /<script([^>]*)>([\s\S]*?)<\/script>/g;
let scriptCount = 0;
for (const match of rendered.matchAll(scriptRegex)) {
  const attrs = match[1] || "";
  const code = match[2] || "";
  scriptCount += 1;
  if (attrs.includes('type="module"')) {
    // Wrap in async function to validate top-level await syntax in ESM script
    new vm.Script(`(async () => {\n${code}\n})`, { filename: `template-module-${scriptCount}.mjs` });
  } else {
    new vm.Script(code, { filename: `template-script-${scriptCount}.js` });
  }
}

assert.ok(scriptCount >= 2, "Expected at least 2 inline script blocks");

const planTemplatePath = resolve(here, "../assets/plan-template.md");
const planTemplate = readFileSync(planTemplatePath, "utf8");
for (const heading of [
  "## Goal",
  "## Target Architecture",
  "## Resolved Decisions",
  "## Invariants (Must Hold)",
  "## Files to Change",
  "## Phase A: Baseline & Red Tests",
  "## Phase B: Refactor",
  "## Phase C: Green Verification & Proof",
  "## Done Criteria",
]) {
  assert.ok(planTemplate.includes(heading), `Missing expected plan template heading: ${heading}`);
}

const verifyTemplatePath = resolve(here, "../assets/verify-template.html");
const verifyTemplate = readFileSync(verifyTemplatePath, "utf8");
assert.equal((verifyTemplate.match(/__VERIFY_DATA__/g) || []).length, 1, "Expected exactly one __VERIFY_DATA__ placeholder");

const sampleVerify = {
  title: "Sample verification",
  repo: "sample-repo",
  summary: "All tests turned green.",
  verdict: "Verified",
  testCommand: "node --test",
  redOutput: "1 fail",
  greenOutput: "2 pass",
  graph: {
    layers: ["Core", "Messaging"],
    nodes: [
      { id: "Service", layer: 0, status: "Matched", sublabel: "Service.ts" },
      { id: "Bus", layer: 1, status: "Matched", sublabel: "Bus.ts" },
    ],
    edges: [
      { from: "Service", to: "Bus", label: "emit()", status: "Unchanged" },
    ],
  },
  tests: [{ name: "isolates errors", kind: "New", before: "Fail", after: "Pass" }],
  invariants: [{ rule: "audit before 201", status: "Verified", evidence: "test 1" }],
  files: [{ path: "src/Service.ts", action: "Rewired", planMatch: "Matched", summary: "Injected bus" }],
  driftNotes: [],
};

const renderedVerify = verifyTemplate.replace("__VERIFY_DATA__", JSON.stringify(sampleVerify));
assert.ok(!renderedVerify.includes("mermaid"), "Verify template should not reference Mermaid");
assert.ok(renderedVerify.includes('id="diff-svg"'), "Verify template should include unified diff SVG");
let verifyScripts = 0;
for (const match of renderedVerify.matchAll(scriptRegex)) {
  const attrs = match[1] || "";
  const code = match[2] || "";
  verifyScripts += 1;
  if (attrs.includes('type="module"')) {
    new vm.Script(`(async () => {\n${code}\n})`, { filename: `verify-module-${verifyScripts}.mjs` });
  } else {
    new vm.Script(code, { filename: `verify-script-${verifyScripts}.js` });
  }
}
assert.ok(verifyScripts >= 2, "Expected at least 2 inline script blocks in verify template");

console.log(`OK: report (${scriptCount} scripts), plan, and verify (${verifyScripts} scripts) templates passed.`);
