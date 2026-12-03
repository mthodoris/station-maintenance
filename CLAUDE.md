# Station Maintenance app: notes for Claude

A phone-first web app (Greek default, English toggle) used by field technicians who are not
computer-savvy. Keep the UI simple: big buttons, few words, plain Greek.

## Stack
- Static files only, no build step: `index.html`, `style.css`, `app.js`, `calibration.js` (calibration sheets + cylinders; loaded before app.js),
  `vendor/supabase-2.45.4.js`, `vendor/jszip-3.10.1.min.js` (lazy-loaded to read .docx). All bundled, not CDN.
- Hosted on GitHub Pages from `main`: https://mthodoris.github.io/station-maintenance/ (live ~1–2 min after push).
- Database: Supabase project **ntvpfcbmcpdozqyxplpp** ("Air Pollution Maintenance", eu-central-1).
  Free plan: it pauses after ~1 week idle; restore it before working.
- `app.js` uses the publishable key (safe to ship). Access is enforced only by RLS.

## Data model (public schema)
- `stations`, `device_types` (code, name, badge, sort_order), `instrument_models` (family → device_types.code),
  `instruments` (devices; serial optional but unique), `station_assignments` (open row = removed_on null; one open per device),
  `alarm_incidents` → `maintenance_records` → `part_installations`, `spare_parts`, `team_members`, `audit_log`,
  `documents` (manuals; files in the private Storage bucket `manuals`, 50 MB limit, opened via signed URLs).
- The 38 original devices have placeholder serials like `xxxxx29` and status `unconfirmed`. These are real data; don't delete them.
- Generic models are named "(δεν έχει οριστεί)" or "... (exact model unconfirmed)"; the app shows them as "Unknown".
- `calibrations` (one per station+date) → `calibration_values` (parameter NO/NO2/NOx/SO2/CO/O3, 9 zero/span columns, linked to the station's device
  of that family) and `calibration_cylinders` (gas, pressure_bar). `app_settings.cylinder_low_bar` (default 30) = red warning limit.
  `documents.kind` is `manual` or `calibration_sheet` (original .docx, stored under `calibrations/<station>/` in the same bucket).
- The .docx parser (`readCalibrationDocx`) expects the ENVIROSYS "Δελτίο Βαθμονόμησης Σταθμού" template; sheets use Greek look-alike letters (ΝΟ).
- RPCs (security invoker): `add_instrument_to_station`, `move_instrument`, `save_calibration(p jsonb)`.

## Roles and security
- `team_members.role`: `viewer` (read only), `editor` (sub-admin: edits everything), `admin` (also approves members).
- Sign-ups create an inactive `viewer` (trigger `private.handle_new_user`); an admin approves them in the app.
- Helpers in schema `private`: `is_active_member()`, `can_edit()`, `is_admin()`. Policies: read = active member,
  insert/update = can_edit, delete = admin. New tables need RLS, grants and the `audit` trigger (`private.write_audit`).
- Supabase Auth: "Confirm email" is OFF (the built-in mailer can't reach technicians). Admin approval is the gate.

## Code conventions
- All UI text lives in `TXT.el` / `TXT.en` at the top of `app.js`; always add both languages.
- Hash routes in `routes`; screens that change data must also match `EDIT_ROUTES` (viewers get redirected).
- Escape every DB value with `esc()`; show edit buttons only when `canEdit()`.
- DB changes: use `apply_migration`, then run `get_advisors` (security).

## Testing (keep it proportional)
- Small wording changes: `node --check app.js` and load the page once.
- Bigger changes: serve locally (`python3 -m http.server`) and drive with Playwright (iPhone 13 emulation).
  Log in with a temporary user created by SQL (`apptest-*@example.com`, also an `auth.identities` row), with a role set in `team_members`.
- Name test records `TEST-CLAUDE…`. Afterwards delete them, the apptest users, and their `audit_log` rows,
  with the `audit` triggers disabled during cleanup and re-enabled after. Confirm the counts match the original data.
- Check every route has its view function; a missing function blanks the whole app.
- Storage files can't be deleted with SQL: remove them through the Storage API (log in as the test admin, `DELETE /storage/v1/object/manuals`).
- Playwright `setInputFiles` drops files whose *path* contains Greek; pass `{name, mimeType, buffer}` instead.
- Before cleanup, check `audit_log` for real users' changes and never delete those.

## Git
- Every release: bump the `?v=` version on `app.js` and `style.css` in `index.html`, or phones keep the cached old version.
- Commit on `main` and push (`git -c push.negotiate=true push origin main`); Pages deploys from it.
- GitHub Pages settings and Supabase Auth settings can't be changed from the session; the owner does those.
