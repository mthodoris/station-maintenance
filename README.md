# Station Maintenance (Συντήρηση Σταθμών)

A phone-friendly web app for logging maintenance on air-quality analysers. It uses the
"Air Pollution Maintenance" Supabase project as its database.

## What technicians can do
- See every station and the analysers in it
- Add an analyser to a station, edit its serial number, status and model
- Report a problem (alarm) and then log the repair that fixed it
- Log any other work: preventive maintenance, calibration, inspection
- Move an analyser to another station or out to storage
- See each analyser's full history

Admins can also approve new accounts, change roles, and edit stations and model names (menu → Admin).

## How accounts work
1. A technician opens the app and taps "Create account".
2. They see "Waiting for approval".
3. An admin opens menu → Admin and taps Approve.

## Hosting
Plain static files, with no build step. Published with GitHub Pages from the `main` branch.

## Files
- `index.html`, `style.css`, `app.js`: the app
- `vendor/`: the Supabase JavaScript library (v2.45.4, MIT licence)
- `manifest.webmanifest`, `icon*`: lets phones add the app to the home screen

The key in `app.js` is Supabase's *publishable* key, which is meant to be public. Who can see and
change what is enforced in the database by row-level security.
