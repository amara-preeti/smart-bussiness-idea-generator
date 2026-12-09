# Security Policy

## Offline-First Privacy Model

IdeaForge Local generates, scores, and persists business ideas entirely locally:
- Browser workflows store data only in `localStorage`.
- `server.js` serves only local browser assets, rejects path traversal (`..`, `%2e%2e`) and internal repository paths with HTTP `403`, and emits `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, and `Content-Security-Policy` headers.
- CSV exports in Python and TypeScript neutralize spreadsheet formula triggers (`=`, `+`, `-`, `@`, `\t`, `\r`).

## Reporting Security Issues

If you discover a vulnerability in `server.js`, frontend sanitization, or export handling, please open a private security advisory or report minimal reproduction steps without sharing sensitive credentials.
