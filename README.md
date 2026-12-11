# Skills

Personal collection of Agent Skills following the [Agent Skills specification](https://agentskills.io/specification).

## Install

Install with the Agent Skills CLI (Claude Code, Codex, Cursor, Pi, Antigravity):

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

## Structure

Each skill lives in its own directory under `skills/` with a `SKILL.md` file:

```text
skills/
└── <skill-name>/
    ├── SKILL.md
    ├── scripts/        # optional
    └── references/     # optional
```
