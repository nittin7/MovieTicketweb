# CineBook 🎬

CineBook is a frontend-only movie ticket booking website built with **plain HTML, CSS and JavaScript**. It is designed to feel like a small real product while still being easy for a student to open, read and modify.

## Files

```text
MovieTicket/
├── index.html
├── script.js
├── style.css
└── README.md
```

## Features

- Responsive dark movie-booking UI
- Sticky navbar with mobile hamburger menu
- Expandable movie search
- City picker saved in `localStorage`
- Rotating featured-movie hero section
- Movie search and genre filters
- Theatre cards with show times
- Date and show-time selection
- Interactive A-H × 10 seat map
- Maximum 8-seat selection
- Persistent booked seats using `localStorage`
- Live ticket total calculation
- Customer form validation
- Booking ID generation
- Printable movie ticket
- Offer-code copy buttons
- Demo sign-in form
- No framework, backend, database or build step required

## Run the project

1. Download or clone the project.
2. Keep all four files in the same folder.
3. Double-click `index.html`.
4. It opens directly in Chrome, Edge, Firefox or another modern browser.

You do **not** need Node.js, npm, XAMPP, Live Server or any backend.

## Local storage used

CineBook stores demo data only inside the current browser:

- `cinebook_city` — selected city
- `cinebook_user` — signed-in email
- `cinebook_booked` — seats already booked for each show
- `cinebook_bookings` — completed booking history
- `cinebook_last` — latest booking record

To reset the demo, open browser DevTools → Application/Storage → Local Storage and clear the CineBook keys.

## Suggested Git commits

```bash
git add index.html README.md
git commit -m "feat: create CineBook page structure and documentation"

git add style.css
git commit -m "style: add responsive CineBook dark theme"

git add script.js
git commit -m "feat: add interactive movie booking flow"

git push origin main
```

## GitHub repository

Target repository: `https://github.com/nittin7/MovieTicket`

If the repository uses `master` instead of `main`, replace the final command with:

```bash
git push origin master
```

## Notes

This is a **frontend demo**. The checkout does not charge money, sign-in is not real authentication, and all bookings exist only in the browser that created them.
