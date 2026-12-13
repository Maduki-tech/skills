# Architecture Change Plan: <Title>

> Self-contained Red-Green execution plan for an implementing agent. Read the referenced files first, lock in baseline and failing tests before editing production code, apply the refactor, verify everything turns green, and capture proof.

- **Repo / Module:** `<repo>`
- **Risk / Reversibility:** `<Low | Medium | High>` / `<Easy | Moderate | Hard>`
- **Impact Report:** `<path-to-html-report-if-available>`

## Goal

<1 to 2 sentences describing the approved architectural shift.>

## Target Architecture

```mermaid
flowchart LR
  ...
```

## Resolved Decisions

- **<Decision topic>:** <Approved choice and brief reason.>

## Invariants (Must Hold)

- <Constraint, compliance rule, or external contract that must still hold after the change, with file reference.>

## Files to Change

| Path | Action | Change |
| --- | --- | --- |
| `<path>` | `Add` / `Rewire` / `Remove` | <One-line description of what changes.> |

## Phase A: Baseline & Red Tests (Before Editing Production Code)

Lock in current behavior and prove the new behavior fails on the old architecture before touching production code:

- [ ] 1. **Baseline tests:** Run existing tests (or add characterization tests in `<test-file>`) covering every item in **Invariants (Must Hold)**. Confirm they pass on the current code.
- [ ] 2. **Red tests:** Add tests in `<test-file>` for the new architectural behavior (for example, error isolation, decoupled events, or new contracts).
- [ ] 3. **Confirm RED:** Run `<test-command>` and record the failing output (the new tests must fail for the expected architectural reason while baseline tests pass).

## Phase B: Refactor (Make Tests Green)

Apply the architectural change in order:

- [ ] 1. <First concrete step with exact file path and symbols.>
- [ ] 2. <Second concrete step.>
- [ ] 3. <Third concrete step.>

## Phase C: Green Verification & Proof

Run every check after the final edit and record the passing output:

1. **Static checks / build:**
   ```bash
   <actual typecheck, build, or lint command for this repo>
   ```
2. **Automated tests (confirm RED -> GREEN):**
   ```bash
   <actual test command>
   ```
3. **Behavioral & invariant verification:**
   - [ ] <Baseline invariant test: Pass before -> Pass after.>
   - [ ] <New architecture test: Fail (Red) before -> Pass (Green) after.>

## Done Criteria

- [ ] Red test output was captured before production edits, showing the new tests failed on the old design.
- [ ] Every item in **Phase B** is implemented and matches **Target Architecture** and **Resolved Decisions**.
- [ ] Every command and scenario in **Phase C** ran and passed after the final edit (all baseline + new tests green).
- [ ] No unrelated files were modified; `git diff` matches **Files to Change**.
- [ ] (Optional) Verification report generated from `assets/verify-template.html` with planned vs. actual diagrams and Red -> Green proof.
