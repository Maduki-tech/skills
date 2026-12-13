# change-architecture

Guides an agent through an architectural change in three gated stages: a read-only impact report, a Red-Green TDD execution plan and refactor, and a visual verification report.

`SKILL.md` sets `disable-model-invocation: true`, so agents do not trigger this skill automatically. Invoke it explicitly when you want to plan and verify a structural refactor.

## Workflow

```mermaid
flowchart LR
  S1["Stage 1: Design and iterate\n(read-only HTML impact report)"] -->|"User approves design"| S2["Stage 2: Plan and execute\n(Red-Green TDD refactor)"]
  S2 -->|"All checks pass green"| S3["Stage 3: Visual proof\n(HTML verification report)"]
```

Each stage stops at a gate before the next begins:

1. **Stage 1 (`SKILL.md`).** The agent stays read-only on project source files. It maps affected files, callers, tests, and contracts, builds a unified diff graph, writes a four-way tradeoff analysis, and renders `/tmp/change-architecture-<slug>.html`. You review the report and iterate until you approve the design.
2. **Stage 2 (`STAGE-2-EXECUTE.md`).** After approval, the agent writes a self-contained Markdown execution plan from `assets/plan-template.md` with real repo paths and commands. Execution runs in three phases: Phase A locks baseline invariant tests and adds failing red tests for the new architecture, Phase B applies the refactor, and Phase C runs all builds, static checks, and tests to confirm green output.
3. **Stage 3 (`STAGE-3-VERIFY.md`).** After execution, the agent audits `git diff` against the approved plan for drift and renders `/tmp/change-architecture-<slug>-verify.html` with a Planned vs. Actual graph, Red-to-Green test proof, an invariants scorecard, and any drift notes.

## Visual examples

### Stage 1: Impact report

Rendered from [`assets/report-template.html`](../../skills/change-architecture/assets/report-template.html). Includes risk and reversibility ratings, an interactive SVG architecture graph with `Diff`, `Before`, and `After` toggles, a filterable affected components table, a four-way tradeoff matrix, migration steps, and open decisions.

![Stage 1 impact report showing the architecture diff graph and impact summary](../images/change-architecture/stage1-impact-report.png)

### Stage 3: Verification report

Rendered from [`assets/verify-template.html`](../../skills/change-architecture/assets/verify-template.html). Shows the overall verdict (`Verified`, `Drift Detected`, or `Failed`), the Red-to-Green test table with captured before/after command output, an invariants scorecard, a Planned vs. Actual graph, and changed file status.

![Stage 3 verification report showing Red-to-Green test proof and captured test output](../images/change-architecture/stage3-verify-report.png)

## Files in this skill

| File | Purpose |
| --- | --- |
| [`SKILL.md`](../../skills/change-architecture/SKILL.md) | Skill metadata (`disable-model-invocation: true`) and Stage 1 instructions. |
| [`STAGE-2-EXECUTE.md`](../../skills/change-architecture/STAGE-2-EXECUTE.md) | Stage 2 instructions for writing the Red-Green TDD plan and running Phases A, B, and C. |
| [`STAGE-3-VERIFY.md`](../../skills/change-architecture/STAGE-3-VERIFY.md) | Stage 3 drift audit rules, verification JSON schema, and allowed graph statuses. |
| [`REPORT-SCHEMA.md`](../../skills/change-architecture/REPORT-SCHEMA.md) | JSON schema, copy limits, and status values for the Stage 1 HTML report. |
| [`assets/report-template.html`](../../skills/change-architecture/assets/report-template.html) | Self-contained Stage 1 HTML report template using the `__REPORT_DATA__` placeholder. |
| [`assets/plan-template.md`](../../skills/change-architecture/assets/plan-template.md) | Stage 2 Markdown execution plan template with Goal, Invariants, Files to Change, and Phases A, B, and C. |
| [`assets/verify-template.html`](../../skills/change-architecture/assets/verify-template.html) | Self-contained Stage 3 HTML verification template using the `__VERIFY_DATA__` placeholder. |
| [`scripts/check-template.mjs`](../../skills/change-architecture/scripts/check-template.mjs) | Node validation script that checks placeholders, required DOM tokens, plan headings, and inline script syntax. |

## Validation

Run the template checker after editing any file under `skills/change-architecture/assets/`:

```bash
node skills/change-architecture/scripts/check-template.mjs
```

It validates that `report-template.html` and `verify-template.html` each contain one data placeholder, parse cleanly in Node's `vm.Script`, avoid Mermaid dependencies, and keep all required headings in `plan-template.md`.
