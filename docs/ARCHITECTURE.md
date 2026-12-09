# Architecture Overview

## Layers

1. **Browser Application (`index.html`, `style.css`, `app.js`):**
   - Owns interactive profile collection, deterministic idea generation (`generateLocalIdeas`), tokenized fit scoring (`computeFitScore`), `localStorage` persistence, and client-side JSON/Markdown/CSV exports.
2. **Local Static Server (`server.js`):**
   - Loopback-bound HTTP static server (`127.0.0.1:3000` by default) enforcing `GET`/`HEAD` only, path-traversal protection, restricted repository-file denial, and defensive security headers.
3. **TypeScript Domain Contracts (`src/`):**
   - Typed contracts (`contracts.ts`), profile normalization (`profile-normalizer.ts`), tokenized scoring (`fit-score.ts`), CSV/JSON/Markdown exporters (`exporters.ts`), and shared client service base (`domain-base.ts`).
4. **Python Analysis & CLI Package (`python_app/`):**
   - Modular deterministic backend covering validation, budget normalization, generation, scoring, ranking, atomic JSON storage, search, analytics, tagging, audit logging, health checks, and CLI execution (`python -m python_app`).
