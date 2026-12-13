# Skills

Personal collection of Agent Skills following the [Agent Skills specification](https://agentskills.io/specification).

## Install

Install all skills with the Agent Skills CLI (Claude Code, Codex, Cursor, Pi, Antigravity):

```bash
npx skills add Maduki-tech/skills
```

Install a single skill:

```bash
npx skills add Maduki-tech/skills --skill <skill-name>
```

Install directly as a Pi package:

```bash
pi install https://github.com/Maduki-tech/skills
```

## Repository components

| Path | Role |
| --- | --- |
| [`package.json`](package.json) | Pi package manifest (`maduki-skills`). Exports `./skills` through the `pi.skills` field so Pi discovers every skill directory automatically. |
| [`skills/`](skills/) | Source directories for all Agent Skills. Each skill lives in its own folder with a `SKILL.md` entrypoint plus optional stage docs, `assets/`, `references/`, and `scripts/`. |
| [`docs/skills/`](docs/skills/) | Per-skill documentation pages with workflow diagrams, file breakdowns, and rendered output screenshots. |
| [`docs/images/`](docs/images/) | Visual previews referenced by the skill documentation pages, grouped by skill name. |

## Skills

| Skill | Invocation | Summary | Docs |
| --- | --- | --- | --- |
| [`change-architecture`](skills/change-architecture/SKILL.md) | Explicit only (`disable-model-invocation: true`) | Maps affected classes, callers, tests, and contracts into an interactive HTML impact report, generates and runs a Red-Green TDD execution plan after approval, and renders an HTML verification report with Red-to-Green proof. | [Documentation](docs/skills/change-architecture.md) |

### `change-architecture` preview

[![Stage 1 impact report preview](docs/images/change-architecture/stage1-impact-report.png)](docs/skills/change-architecture.md)

See [docs/skills/change-architecture.md](docs/skills/change-architecture.md) for the full three-stage workflow, Stage 3 verification report screenshot, file breakdown, and validation command.

## Structure

Each skill lives under `skills/<skill-name>/`, with optional human-facing documentation under `docs/skills/<skill-name>.md`:

```text
.
├── package.json
├── README.md
├── docs/
│   ├── images/
│   │   └── <skill-name>/
│   └── skills/
│       └── <skill-name>.md
└── skills/
    └── <skill-name>/
        ├── SKILL.md
        ├── assets/         # optional templates
        ├── references/     # optional reference docs
        └── scripts/        # optional validation or helper scripts
```

## Validation

Run the skill validation scripts before committing template changes:

```bash
node skills/change-architecture/scripts/check-template.mjs
```
