# Binary Asset Workflow

This project uses a **hybrid pattern**:

1. Keep runtime web assets in `/public` (e.g. PNG/WebP used by Next.js).
2. Keep **editable source-of-truth** in text-based formats when possible (`.svg`, `.json` specs).
3. Use Git LFS for large design/source files (`.psd`, `.ai`, `.pdf`, `.zip`, etc.).

## Why
- Binary files do not support line-level diffs/review comments.
- Text-based sources (`.svg`, `.json`) are reviewable and version-friendly.
- LFS avoids bloating normal Git history with heavy assets.

## Telekinesis logo pattern
- Editable master: `assets/brand/telekinesis-logo-master.svg`
- Asset spec: `assets/brand/telekinesis-logo.spec.json`
- Runtime output: `public/brand/telekinesis-logo.svg`
- Icon output: `src/app/icon.svg`

## Commands
```bash
npm run asset:check
```

## Git LFS setup (once per machine)
```bash
git lfs install
git lfs pull
```
