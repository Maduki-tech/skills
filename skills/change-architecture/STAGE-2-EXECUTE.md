# Stage 2: Lock the Plan & Execute (Red-Green TDD)

Enter this stage only after explicit user approval of the Stage 1 design.

## 1. Write the Red-Green execution plan

Read `assets/plan-template.md` from this skill's directory and write a self-contained execution plan to `/tmp/change-architecture-<slug>-plan.md` (or a repo path the user specified, such as `docs/architecture-change-<slug>.md`).

Ground every section in the real repository:
- Read build and test configs (`package.json`, `Makefile`, `pyproject.toml`, etc.) for exact commands; if no test suite exists, name the exact test file and runner command to add.
- Align **Target Architecture**, **Resolved Decisions**, **Files to Change**, and **Phase B** to the single approved design.
- Follow the template's Phase A / B / C order: **characterization** tests for invariants (passing on old code) plus **red** tests for the new architectural behavior before editing production code, then the refactor, then **green** verification.

If the user asked only for the plan (or wants to review it first), return the plan path and stop.

## 2. Execute the plan

Run the plan in strict order:
1. **Phase A (Red):** Run baseline characterization tests (confirm Pass) and add the new architectural tests. Run the test command and capture the **red** output showing the new tests fail for the expected architectural reason while baseline tests pass.
2. **Phase B (Refactor):** Apply the architectural changes in `Files to Change`.
3. **Phase C (Green):** Run every static check, build, and test command after the final edit. Capture the **green** output and confirm `git diff` covers only the intended files.

## Done when (Stage 2)

- The approved design is captured in the Markdown plan with real repo paths and commands.
- When executed: **red** output was captured before any production edit, all Phase B edits are complete, and every Phase C check passes **green**.
- Next: read [`STAGE-3-VERIFY.md`](STAGE-3-VERIFY.md) to render visual proof.
