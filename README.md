# Agrigate Training – installable web app (Google Sheets results)

- `docs/` – the app (static files). Host on any static host (GitHub Pages / Netlify). Opens in any browser; "Install app" / "Add to Home screen" gives the Agrigate Training logo icon.
- `docs/app-config.js` – paste the Apps Script Web app URL into `SHEET_URL`.
- `google-sheet/Code.gs` – paste into the results Google Sheet → Extensions → Apps Script; deploy as Web app (Execute as Me, Anyone). Manager PIN is at the top (`MANAGER_PIN`).
- After changing any file in `docs/`, run `python3 tools/make-sw.py` so phones pick up the update.
- Content (5 programmes) copied from artifact TrvpZtQLj9wMRArGFwrPnd on 2026-12-17; players identical in all 5 folders.

Data: sheet "Results" (one row per test attempt, de-duplicated by Record ID) and "Summary" (one row per Staff ID, rebuilt on every new result).
Staff sign in with name + Staff ID + position (no password). Progress is restored on a new phone from the sheet by Staff ID.
- Hosting: GitHub Pages from the `docs/` folder of the main branch.
