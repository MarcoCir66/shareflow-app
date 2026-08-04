# SkillSpector

[SkillSpector](https://github.com/NVIDIA/SkillSpector) is NVIDIA's open-source
scanner for AI agent skills. It performs static analysis (AST + YARA
signatures) and, optionally, LLM-based semantic review to flag prompt
injection, data exfiltration, privilege escalation, supply-chain, and other
risky patterns across 17 vulnerability categories.

This repo doesn't currently ship any Claude/agent skill packages, but the
tooling is wired up so that any skill files added under this project (or
third-party skills pulled in before use) can be scanned before they're
trusted.

## Install & run locally

```bash
scripts/skillspector.sh                # scans the repo root, no LLM calls
scripts/skillspector.sh path/to/skill  # scan a specific directory/file/zip/URL
```

The script installs `uv` and the `skillspector` CLI on first run if they
aren't already present (via `uv tool install git+https://github.com/NVIDIA/skillspector.git`).
Requires network access and Python 3.12+.

To pass extra flags straight through to the CLI (e.g. to enable LLM-based
analysis with an API key configured), append them after the target:

```bash
scripts/skillspector.sh ./some-skill --format json
```

See the [SkillSpector README](https://github.com/NVIDIA/SkillSpector) for the
full list of `scan` options.

## CI

`.github/workflows/skillspector.yml` runs the same scan on demand
(`workflow_dispatch`) and can be pointed at any target path via the
`target` input. It's not wired into required PR checks since this repo has
no skill content to gate on yet — enable that once skills are added.
