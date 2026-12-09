# Contributing to IdeaForge Local

Thank you for contributing to IdeaForge Local!

## Branch & Pull Request Conventions

- Never commit directly to `main`.
- Branch from the latest `main` using descriptive prefixes:
  - `feature/pr-XXX-description`
  - `fix/pr-XXX-description`
  - `test/pr-XXX-description`
  - `docs/pr-XXX-description`
  - `refactor/pr-XXX-description`
  - `ci/pr-XXX-description`

## Local Verification Checklist

Before opening a Pull Request, verify all relevant checks pass locally:

```powershell
npm run check
npm test
.\.venv\Scripts\python.exe -m pytest -q
```

## Review Guidelines

- Keep each PR focused on one clear change.
- Include unit or integration tests for bug fixes and new behavior.
- Never commit credentials, build outputs (`dist/`), or archive bundles (`*.zip`).
