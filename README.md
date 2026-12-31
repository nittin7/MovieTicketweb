CineBook — Movie Ticket Booking
CineBook is a frontend-only movie ticket booking website built with plain HTML, CSS and JavaScript. It is designed for a simple local browser experience and does not require a backend, database, framework or build tool.
Files
MovieTicket/
├── index.html
├── style.css
├── script.js
└── README.md
Current design
- Dark cinematic coffee-brown interface
- Cream text for readable content
- Red booking buttons and ticket actions
- Gold ratings, coupon highlights and certificate badges
- Teal secondary accents and showtime interactions
- Responsive layout for desktop, tablet and mobile
- CSS-generated fictional movie artwork
- Clear U/A certificate labels
Main features
- Featured movie hero banner with automatic slider
- Now Showing movie cards
- Movie search and genre filtering
- City selection with theatre filtering
- Theatre cards with area, facilities, price and showtimes
- Interactive movie details modal
- Date and showtime selection
- A-H seat map with available, selected and booked seats
- Maximum eight seats per booking
- Live ticket count and price calculation
- Coupon or token billing support
- UPI payment ID field
- Demo card and wallet payment options
- Upcoming Movies section
- Remind Me buttons for upcoming movies
- Booking form validation
- Cinema-style printable ticket
- Booking ID generation
- Offer-code copy buttons
- Demo sign-in and account menu
- Light/dark theme preference using localStorage
Coupon codes
The demo billing supports these sample coupon tokens:
Code	Benefit
CINE50	₹50 off for bookings of ₹300 or more
WEEKDAY20	20% discount
STUDENT15	15% discount
PAIR99	Special price for bookings of two or more seats
These are demonstration coupons only.
UPI payment
The checkout includes a UPI ID field such as:
yourname@upi
The UPI payment is simulated locally. No real money is transferred and no real payment gateway is connected.
How to run
1. Keep all four files in the same folder.
2. Double-click index.html.
3. Open it in Chrome, Edge or Firefox.
No Node.js, npm, XAMPP or Live Server is required.
How to change the design
Open style.css and edit the main colour variables:
:root {
  --bg: #17110B;
  --surface: #241A10;
  --text: #FFF3D6;
  --primary: #E63946;
  --accent: #F4B942;
  --pop: #2A9D8F;
}
The variables control the background, panels, text, buttons, highlights and teal accents across the site.
How to change movie data
Open script.js and edit the movies array:
{
  id: 'new-movie',
  title: 'My New Movie',
  cert: 'U/A',
  dur: '2h 10m',
  genres: ['Action', 'Drama'],
  lang: 'Tamil',
  rating: 8.5,
  c1: '#30121d',
  c2: '#0f5e61',
  desc: 'Short movie description.'
}
The c1 and c2 values control the fictional poster gradient.

Upcoming movies can be changed in the upcomingMovies array. Theatres and showtimes can be changed in the theatres array.
Browser storage
CineBook stores demo data in the current browser using localStorage:
- cinebook_city
- cinebook_theme
- cinebook_user
- cinebook_booked
- cinebook_bookings
- cinebook_last
- cinebook_reminders
To reset the demo, open browser DevTools → Application/Storage → Local Storage and clear the CineBook entries.
Important limitation
This is a frontend demonstration. Login, Google/Apple buttons, UPI, card payment, wallet payment and booking availability are simulated. A production application would require a secure backend, authentication service, payment gateway and live theatre database.
Git update commands
git add README.md
git commit -m "Update CineBook documentation"
git push