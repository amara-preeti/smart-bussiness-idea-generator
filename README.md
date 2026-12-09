# IdeaForge Local

IdeaForge Local is an offline-first business idea generator. It uses deterministic templates and local scoring rules, so user input never leaves the browser and no external credentials or cloud AI service are required.

## Run

Requirements: Node.js 16 or newer (Node 24+ recommended for running TypeScript unit tests directly). Python 3.11 or newer is optional for the analysis utilities and CLI.

```powershell
npm install
npm run build
npm start
```

Open <http://127.0.0.1:3000>. The project has no runtime JavaScript dependencies, so `npm install` only confirms the package manifest; it does not contact a remote AI service.

For a direct local analysis check and CLI usage:

```powershell
.\.venv\Scripts\python.exe -m pytest -q
.\.venv\Scripts\python.exe -m coverage run -m pytest
.\.venv\Scripts\python.exe -m coverage report --include="python_app/*"
.\.venv\Scripts\python.exe -m python_app health
```

Useful Node commands:

```powershell
npm run check
npm test
npm run coverage
```

The build command validates the JavaScript entry points, emits `dist/manifest.json`, and copies the browser assets into `dist/`. The development server serves only safe static browser assets on `127.0.0.1`.

## Features

- Generates budget-aware business ideas from skills, budget, industry, audience, and context.
- Computes tokenized fit scores (`0–100`) consistently across browser JS, TypeScript, and Python.
- Stores saved ideas in browser `localStorage` with filtered search, deduplication, and JSON/Markdown/CSV exports.
- Uses no external network request, telemetry, credential, or cloud service.

## Architecture & Documentation

- [Architecture Overview](docs/ARCHITECTURE.md)
- [Python API Reference](docs/PYTHON_API.md)
- [Accessibility Checklist](docs/ACCESSIBILITY.md)
- [Contributing Guidelines](CONTRIBUTING.md)
- [Security Policy](SECURITY.md)

## Security and licensing

No sensitive data or external credentials are required. This repository intentionally does not include an open-source license file.
