# STATUS

## What was built

Free Disability Benefits Kit — a free, fillable, printable paperwork kit for adults in the United States applying for Social Security disability benefits (SSDI or SSI). Produced by Asdale Dynamics, LLC. Education only — not medical advice.

**HTML forms** (fillable in any browser, print cleanly with `@media print` styles, a Print button, credit footer, education-only notice):
- `html/symptom-log.html` — dated daily symptom log (severity 1–10, duration, triggers, what helped, notes, weekly review).
- `html/doctor-letter-tracker.html` — tracks doctor/records requests: date requested, provider, type, needed-by date, status, follow-up, received date, filed checkbox.
- `html/application-checklist.html` — four-phase checklist (get ready, complete the application, after you apply, if you are denied) with checkboxes and submission date/confirmation fields.
- `html/appeal-letter.html` — fillable appeal letter template for a denied claim.
- `html/appeal-request.html` — fillable appeal request form (reconsideration / hearing / Appeals Council / other).

**Markdown guides** (each over 3000 words, plain English, step-by-step, education only):
- `markdown/symptom-log.md` (3051 words)
- `markdown/doctor-letter-tracker.md` (3126 words)
- `markdown/application-checklist.md` (3056 words)
- `markdown/appeal-templates.md` (3163 words)

**Project files:**
- `README.md` — kit overview, Usage section with copy-paste commands, who it's for, important notices, credit to Asdale Dynamics, LLC, license.
- `LICENSE` — MIT License, copyright line exactly `Copyright (c) 2026 Asdale Dynamics, LLC`.
- `package.json` — test script `node --test`, `"type": "module"`.
- `test/kit.test.js` — offline test suite (10 tests).
- `idea.md` — idea record with `VERDICT: BUILD`.
- `STATUS.md` — this file.

## How to run it

No installation, no account, and no internet required after you have the files.

Open a form in your default browser and print:

```bash
# macOS
open html/symptom-log.html
open html/doctor-letter-tracker.html
open html/application-checklist.html
open html/appeal-letter.html
open html/appeal-request.html

# Linux
xdg-open html/symptom-log.html
xdg-open html/doctor-letter-tracker.html
xdg-open html/application-checklist.html
xdg-open html/appeal-letter.html
xdg-open html/appeal-request.html

# Windows
start html/symptom-log.html
start html/doctor-letter-tracker.html
start html/application-checklist.html
start html/appeal-letter.html
start html/appeal-request.html
```

Once a page is open, press `Ctrl+P` (Windows/Linux) or `Command+P` (Mac), or click the Print button on the page, to print. The Print button and navigation links disappear when printing, so only the form appears on paper.

Read the step-by-step guides in `markdown/`.

## Verification results

Test command: `npm test` (runs `node --test`, fully offline).

Result: 10 tests, 10 pass, 0 fail.

Tests cover:
- README.md has a Usage section with copy-paste commands and credits Asdale Dynamics, LLC.
- LICENSE is MIT with the exact copyright line `Copyright (c) 2026 Asdale Dynamics, LLC`.
- package.json defines a `node --test` test script.
- All five HTML forms and four Markdown guides exist.
- Each HTML page has `<!DOCTYPE html>`, `<html>`, fillable form controls, `@media print` styles, a print action, Asdale Dynamics, LLC credit, and the education-only notice.
- Each Markdown guide has 3000+ words.
- No stubs, TODOs, or placeholder content in any project file.
- All local links in Markdown and HTML point to existing files (no broken links, no external URLs in form navigation).

Node version: v20.19.2. npm version: 11.21.1.

## Known gaps

- This kit is U.S.-specific (SSDI/SSI). It does not cover other countries' disability systems.
- The kit is education only and is not medical, legal, or benefits advice. It does not file anything with the Social Security Administration for the user.
- Appeal deadlines are strict (usually 60 days from a denial letter); users must track and meet them themselves.
- The HTML forms are static files with no data storage; nothing is saved online or sent anywhere. Users must keep their own printed or saved copies.
- No build step, bundler, or framework is used; forms are plain HTML/CSS.

## Git

Initialized locally and committed as `2e3f903` (root commit) plus a follow-up commit for README improvements. No remote repository created. Nothing pushed.
