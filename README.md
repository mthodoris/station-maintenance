# Station Maintenance (Συντήρηση Σταθμών)

A phone-friendly web app for logging maintenance on air-quality analysers. It uses the
"Air Pollution Maintenance" Supabase project as its database.

## What technicians can do
- See every station and the analysers in it
- Add an analyser or any other station device (BTX, data logger, GSM modem, A/C, rain gauge,
  wind speed/direction, evaporimeter, solar radiation, sampling systems…) and edit its serial number, status and model
- Report a problem (alarm) and then log the repair that fixed it
- Log any other work: preventive maintenance, calibration, inspection
- Move an analyser to another station or out to storage
- See each analyser's full history
- Keep manuals and documents (PDF, photos, Word, Excel) in a shared library, linked to device types
- Record station calibrations: pick the Word (.docx) calibration sheet and the form fills itself in
  (zero/span values per gas, cylinder pressures), or type them by hand. The original sheet is kept.
- See gas cylinder pressures per station; a cylinder below the limit (default 30 bar, set on the
  "Device types and models" page) shows in red on the station list

## Roles
| Role | Can see | Can add / edit | Can approve members |
|---|---|---|---|
| Viewer (Επισκέπτης) | everything | no | no |
| Sub-admin (Υπο-διαχειριστής) | everything | everything, incl. stations and model names | no |
| Admin (Διαχειριστής) | everything | everything | yes |

These rules are enforced by the database, not just hidden in the app.

## How accounts work
1. A new person opens the app and taps "Create account".
2. They see "Waiting for approval".
3. An admin opens menu → Admin and approves them as Sub-admin or Viewer. The role can be changed later.

## Change log
The database records every add, change and delete in `audit_log`: who, when, and the before/after
values. Everyone can read it in the app under menu → Changes; nobody can edit or delete it from the app.

## Hosting
Plain static files, with no build step. Published with GitHub Pages from the `main` branch.

## Files
- `index.html`, `style.css`, `app.js`, `calibration.js`: the app
- `vendor/`: the Supabase JavaScript library (v2.45.4, MIT licence) and JSZip (v3.10.1, MIT licence, reads .docx files)
- `manifest.webmanifest`, `icon*`: lets phones add the app to the home screen

The key in `app.js` is Supabase's *publishable* key, which is meant to be public. Who can see and
change what is enforced in the database by row-level security.

## Device types
Device types live in the `device_types` table (16 to start: the five Horiba analyser families plus
the other station equipment). Sub-admins can add more types and models in the app under
menu → Device types and models. Serial numbers are optional, because some equipment has none.
