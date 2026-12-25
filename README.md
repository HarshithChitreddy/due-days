# Due days

A subscription calendar. See which subscriptions renew on which day, and how much is left to pay this month.

**[Open the app](https://harshithchitreddy.github.io/due-days/)**

<img src="screenshot.png" alt="Due days showing December 2026 with subscription renewals on a spiral-bound calendar" width="320">

## Features

- **Monthly total** that rolls to the new amount when you change month
- **Spiral-bound calendar** with each service's logo on its payment day, and a page-curl animation between months
- **Upcoming list**, sorted by date, price or name
- **Add, edit and delete** subscriptions that renew weekly, monthly, every 3 or 6 months, or yearly, with undo for deletes
- **Totals** per month and per year, in 12 currencies (changing currency changes the symbol; prices are not converted)
- **Backup and restore** to a file, to keep your data safe or move it to another device
- **Calendar export** (`.ics`) of every renewal, with a reminder the day before
- **Installs like an app** and works offline
- **Light and dark mode**, with layouts for phones and desktops

## Run it

Use the [live version](https://harshithchitreddy.github.io/due-days/), or run your own copy. There is nothing to install or build: download the repository and open `index.html` in a browser.

## Saving

Your subscriptions are saved in your browser (`localStorage`) and never leave your device. They don't sync between browsers or devices, and clearing the browser's site data deletes them, so save a backup from the ⓘ button now and then. Restoring adds to what is already there, and can be undone.

On iPhone and iPad, the installed app keeps its own data, separate from Safari. Save a backup in Safari first, then restore it in the installed app.

The calendar file is a snapshot: export it again after you change a subscription. Some calendars, including Google Calendar, may use their own default reminders instead of the ones in the file.

The same file also runs as a claude.ai artifact, where subscriptions are saved privately for the signed-in person instead.

## How it works

The app is in `index.html`: plain HTML, CSS and JavaScript with no framework. `sw.js` keeps it working offline, and `manifest.webmanifest` and `icons/` let it be installed; these apply only when it is served over the web. The page curl splits the calendar page into thin strips, each hinged to the one above it with CSS 3D transforms.

## Credits

The design is inspired by [Rema](https://getrema.app/). This project is not affiliated with it. Service logos come from [Simple Icons](https://simpleicons.org/) and are trademarks of their owners.
