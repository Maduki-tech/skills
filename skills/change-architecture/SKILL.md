---
name: change-architecture
description: Design, plan (Red-Green TDD), and visually verify an architectural change with interactive HTML reports.
disable-model-invocation: true
---

# Change Architecture

Run architectural changes in three gated stages: design and impact report (this file), Red-Green TDD plan and execution ([`STAGE-2-EXECUTE.md`](STAGE-2-EXECUTE.md)), and visual verification ([`STAGE-3-VERIFY.md`](STAGE-3-VERIFY.md)).

## Stage 1: Design & Iterate (Read-Only)

Keep Stage 1 strictly read-only on project source files; write only the HTML impact report until the user approves the design.

### 1. Clarify ambiguity first

If the target area, desired structure, or constraints are ambiguous, ask brief clarifying questions before inspecting code.

### 2. Map the blast radius

Work outward from the change seam using search-first, scoped reads so every affected class, module, caller, test file, and external contract (APIs, DB schemas, event payloads) is verified from code:
- **Search before reading.** Use path search and symbol or import grep to build the candidate file list before opening files outside the target area.
- **Match read depth to impact.** Read core files being redesigned in full. For direct callers, consumers, and contracts, grep for usage sites and read only the imports and surrounding blocks unless that file is also being rewired. For tests, locate matching test files and check test names and key assertions.
- **Stop at stable boundaries.** When a caller or dependency sits behind an unchanged interface, record it as a boundary node and stop traversing. Restrict reads to hand-written source and config files, skipping generated output, lockfiles, and vendored code.

Capture:
- Every affected file with its path, current responsibility, and dependencies.
- Architectural layers (2 to 4 columns, e.g., `Entrypoints`, `Core`, `Data`, `External`) and current nodes/edges among the affected components.

### 3. Model the target architecture

Build a single unified diff graph (`graph.layers`, `graph.nodes`, `graph.edges`) combining current and proposed elements so shared nodes stay pinned when toggling `Diff`, `Before`, and `After`:
- Assign each node a 0-based `layer` index and a `status` (`Added`, `Rewired`, `Removed`, `Unchanged`, or `Warning` for constraint/compliance hotspots).
- Assign each edge a `status` (`Added`, `Removed`, or `Unchanged`).
- Match `graph.nodes[].id` to `components[].name` so clicking a node links to its component row.

### 4. Evaluate tradeoffs

Ground an opinionated four-way tradeoff analysis in specific files, classes, and call paths:
- **What you save:** code, indirection, dependencies, maintenance overhead, or runtime cost removed.
- **What you leave behind:** capabilities, abstractions, extension points, or guarantees dropped.
- **What gets better:** concrete gains in readability, testability, coupling, performance, or change velocity.
- **What gets worse:** new failure modes, tighter coupling, migration friction, or harder future changes.

Add:
- Overall impact `risk` (`Low`, `Medium`, `High`) and `reversibility` (`Easy`, `Moderate`, `Hard`).
- An ordered migration path (3 to 5 steps) aligned with `graph` (state explicitly if it follows a modified recommendation). Mention updating existing tests only when test files exist in the repo; otherwise say "add tests".
- 1 to 3 concrete open decisions to resolve before coding.
- A short recommendation.

### 5. Render the HTML report and wait

Read [`REPORT-SCHEMA.md`](REPORT-SCHEMA.md) for the exact JSON shape and copy limits, then read `assets/report-template.html` from this skill's directory and replace `__REPORT_DATA__` with the JSON object.

Write the HTML file to `/tmp/change-architecture-<slug>.html` (or the user's chosen path) and open it if `xdg-open` or `open` is available.

Reply concisely in chat with the report path, a 2 to 4 line summary of the main finding and recommendation, and the open decisions. Stop here and wait for user feedback.

### 6. Iterate until approved

If the user adjusts the design, stay in Stage 1: update the model, re-render the report to the same path, reopen it, and wait again.

## Done when (Stage 1)

- Every affected module, caller, test file, and external contract in the blast radius is verified from code.
- The HTML report is written with valid JSON matching [`REPORT-SCHEMA.md`](REPORT-SCHEMA.md) and zero project source files were edited.
- You are waiting for explicit user approval.

## Next stages

- **Only after explicit user approval of the Stage 1 design:** read [`STAGE-2-EXECUTE.md`](STAGE-2-EXECUTE.md).
- **Only after Stage 2 execution completes:** read [`STAGE-3-VERIFY.md`](STAGE-3-VERIFY.md).
