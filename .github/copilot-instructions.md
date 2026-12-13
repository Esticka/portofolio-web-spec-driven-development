# Repository Instructions

## Architecture
- This repository is a personal portfolio web project (`index.html`, `assets/`, and `README.md`) developed using Spec-Driven Development (`specs/001-portofolio-web/spec.md`, `plan.md`, `tasks.md`).
- `.github/workflows/deploy.yml` handles deployment workflows, and `.github/skills/` or `.github/agents/` holds agent/skill configurations.

## Conventions
- Align implementation reviews and changes with requirements and tasks in `specs/001-portofolio-web/`.
- Keep changes focused on the requested scope without modifying unrelated files or sections.
- Never invent URLs, project details, metrics, or test outcomes that are not directly observed in files or outputs.

## Testing & Verification
- Check HTML structure, asset paths in `assets/`, responsive layout behavior, link/image integrity, and specification coverage.
- State clearly what was verified directly from repository files versus what still requires browser or runtime inspection.

## Security
- Never commit secrets, tokens, API keys, or sensitive personal credentials.
- Keep agent tool access scoped to the minimum needed for the task.