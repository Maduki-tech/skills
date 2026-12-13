# Stage 3: Visual Proof (HTML Verification Report)

Enter this stage after Stage 2 execution completes.

## 1. Audit for drift

Compare `git diff` and the edited files against the approved plan (`Files to Change`, `Target Architecture`, and `Invariants`). Account for every difference between planned and actual structure as **drift** rather than assuming everything matched.

## 2. Render the verification report

Read `assets/verify-template.html` from this skill's directory and replace `__VERIFY_DATA__` with JSON matching this structure:

```json
{
  "title": "Order event decoupling",
  "repo": "orders-service",
  "summary": "All baseline and new event-isolation tests turned green with zero architectural drift.",
  "verdict": "Verified | Drift Detected | Failed",
  "testCommand": "node --test",
  "redOutput": "Captured failing test output before production edits",
  "greenOutput": "Captured passing test output after production edits",
  "graph": {
    "layers": ["Entrypoints", "Core", "Data"],
    "nodes": [
      { "id": "OrderService", "layer": 1, "status": "Matched", "sublabel": "OrderService.ts" },
      { "id": "EventBus", "layer": 2, "status": "Matched", "sublabel": "EventBus.ts" }
    ],
    "edges": [
      { "from": "OrderService", "to": "EventBus", "label": "emit()", "status": "Unchanged" }
    ]
  },
  "tests": [
    { "name": "isolates mailer failures", "kind": "Baseline | New", "before": "Pass | Fail", "after": "Pass | Fail" }
  ],
  "invariants": [
    { "rule": "Audit log writes before 201 response", "status": "Verified | Failed", "evidence": "test: writes audit log synchronously" }
  ],
  "files": [
    { "path": "src/OrderService.ts", "action": "Added | Rewired | Removed", "planMatch": "Matched | Adjusted", "summary": "Injected EventBus and removed LegacyMailer" }
  ],
  "driftNotes": []
}
```

### Allowed graph and drift statuses

Use these exact values so `verify-template.html` renders Planned vs. Actual diff states accurately:
- `graph.nodes[].status`:
  - `Matched`: implemented as planned.
  - `Adjusted`: present, but diverged from the plan (renders amber).
  - `Missing`: planned node absent in actual code (renders red).
  - `Added`: unplanned node introduced during execution (renders green).
  - `Rewired`: planned node whose connections changed differently than planned (renders blue).
- `graph.edges[].status`: `Unchanged` (matched plan), `Added` (unplanned edge in actual code), `Removed` (planned edge missing in actual code).
- `driftNotes`: list one concise string per divergence whenever any node, edge, or file is not `Matched` / `Unchanged`, and set `verdict` to `"Drift Detected"` (or `"Failed"` if any test or invariant failed).

Write the completed file to `/tmp/change-architecture-<slug>-verify.html`, open it if `xdg-open` or `open` is available, and summarize the verdict in chat.

## Done when (Stage 3)

- `git diff`, edited files, and captured Red/Green outputs were re-read and audited against the plan for drift.
- The HTML verification report is written with valid JSON, Planned vs. Actual graph statuses, Red-to-Green test proof, invariants scorecard, and any drift notes.
