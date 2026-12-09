# Changelog

## Unreleased

### Security & Reliability
- Prevented path traversal, malformed percent escapes, non-GET/HEAD methods, and internal file exposure in `server.js`, and added HTTP security headers.
- Neutralized CSV formula injection triggers across Python (`python_app/export.py`), TypeScript (`src/exporters.ts`), and browser (`app.js`) exports.
- Fixed saved-idea deletion on filtered lists, guarded `localStorage` parsing, and added clipboard error feedback in `app.js`.
- Made `IdeaRepository` writes atomic, single-read on removal, and resilient against corrupt JSON.

### Features, Testing & CI
- Added Node test coverage across JS utilities, static server behavior, build manifests, HTML/CSS hygiene, and TypeScript modules.
- Added tokenized multi-skill scoring, budget-aware generation, `python -m python_app` CLI, `AuditLog`, and expanded Python unit/integration tests.
- Added GitHub Actions CI workflows for Python, Node, and credential hygiene checks.
