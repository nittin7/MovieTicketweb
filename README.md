CineBook
CineBook is a frontend-only movie ticket booking website built with plain HTML, CSS and JavaScript.
Current design
- White and sky-blue responsive interface
- Home, Movies, Theatres and Offers sections
- Search, city selection and light/dark theme controls
- Fictional movie cards with original gradient artwork
- Automatic featured movie slider
- Interactive theatre showtimes and seat map
- Live seat count and ticket total
- Customer validation, booking confirmation and printable ticket
- Offer-code copy buttons
Sign-in experience
The Sign In button opens a Get Started panel with demo options inspired by the supplied reference design:
- Continue with Google
- Continue with Email
- Continue with Apple
- Indian mobile number login with +91
- Terms and Privacy Policy text
After a demo login, the button changes to Account. The account menu contains Notifications, Your Orders, Your Wishlist, Stream Library, Play Credit Card, Help & Support, Accounts & Settings, Rewards and BookAChange.
Folder structure
MovieTicket/
├── index.html
├── style.css
├── script.js
└── README.md
How to run
1. Keep all files in the same MovieTicket folder.
2. Double-click index.html.
3. Open it in Chrome, Edge or Firefox.
No Node.js, npm, XAMPP, Live Server or backend is required.
How to update the code
Change colours
Open style.css and edit the white-and-sky-blue colour section near the bottom:
:root {
  --bg: #f5fbff;
  --pink: #0b9ed0;
  --red: #078dcc;
  --text: #183142;
}
Save the file and refresh the browser.
Change movies
Open script.js and edit the movies array near the top:
title: 'Veera Nayagan',
genres: ['Action', 'Drama'],
lang: 'Tamil',
rating: 8.5,
c1: '#30121d',
c2: '#0f5e61'
c1 and c2 control the poster gradient colours.
Change theatres and offers
Edit the theatres array to change theatre names, cities, prices and showtimes. Edit the offers array to add or change coupon codes.
Browser storage
CineBook stores demo data in localStorage: cinebook_city, cinebook_theme, cinebook_user, cinebook_booked, cinebook_bookings and cinebook_last.

To reset the demo, open DevTools → Application/Storage → Local Storage and clear the CineBook values.
Important limitation
Google, Apple, email, mobile login and payment flows are simulated frontend actions. No real authentication, payment or server-side booking is performed.
Git commands
git add index.html style.css script.js README.md
git commit -m "Update CineBook white sky-blue user interface"
git push origin main