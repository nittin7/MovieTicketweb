const movies = [
  { id:'veera', title:'Veera Nayagan', cert:'U/A', dur:'2h 30m', genres:['Action','Drama'], lang:'Tamil', rating:8.5, c1:'#30121d', c2:'#0f5e61', desc:'A fearless young man returns home when an old promise puts his family and an entire city in danger. One night changes everything.' },
  { id:'afterglow', title:'Afterglow', cert:'U/A', dur:'2h 08m', genres:['Romance','Drama'], lang:'Tamil', rating:8.2, c1:'#4f173c', c2:'#25395e', desc:'Two strangers keep meeting at the wrong time until one final evening forces them to choose between comfort and courage.' },
  { id:'ironpulse', title:'Iron Pulse', cert:'U/A', dur:'2h 18m', genres:['Action','Thriller'], lang:'Tamil', rating:8.8, c1:'#401010', c2:'#604719', desc:'A railway engineer uncovers a sabotage plot that can shut down the city and has only one night to stop it.' },
  { id:'orbit9', title:'Orbit 9', cert:'U/A', dur:'2h 15m', genres:['Sci-Fi','Adventure'], lang:'English', rating:8.4, c1:'#132134', c2:'#17605d', desc:'A routine deep-space mission becomes a fight for survival when the crew receives a signal that should not exist.' },
  { id:'midnight', title:'Midnight Filter', cert:'A', dur:'1h 56m', genres:['Mystery','Thriller'], lang:'Tamil', rating:7.9, c1:'#101018', c2:'#5b164c', desc:'A photographer notices the same unknown face in every picture taken after midnight, each one closer than the last.' },
  { id:'kaveri', title:'Kaveri Days', cert:'U', dur:'2h 02m', genres:['Family','Comedy'], lang:'Tamil', rating:8.1, c1:'#4e2a19', c2:'#6b5d24', desc:'Three generations under one roof turn a family wedding into a warm, chaotic and unforgettable week.' }
];

const upcomingMovies = [
  {
    id: 'shadow-city',
    title: 'Shadow City',
    genre: 'Action Thriller',
    lang: 'Tamil',
    release: 'Coming 15 January',
    c1: '#24111A',
    c2: '#B32636'
  },
  {
    id: 'starbound',
    title: 'Starbound',
    genre: 'Sci-Fi Adventure',
    lang: 'English',
    release: 'Coming 28 January',
    c1: '#101B3A',
    c2: '#2A9D8F'
  },
  {
    id: 'golden-river',
    title: 'Golden River',
    genre: 'Family Drama',
    lang: 'Tamil',
    release: 'Coming 5 February',
    c1: '#5A3215',
    c2: '#F4B942'
  },
  {
    id: 'the-last-door',
    title: 'The Last Door',
    genre: 'Mystery Horror',
    lang: 'Malayalam',
    release: 'Coming 18 February',
    c1: '#171717',
    c2: '#55315F'
  }
];

const theatres = [
  { id:'broadway', name:'Broadway Cinemas', city:'Coimbatore', area:'Peelamedu', price:220, times:['10:20 AM','1:45 PM','6:20 PM','10:05 PM'], info:'Dolby Atmos • Parking • Food court' },
  { id:'inox-prozone', name:'INOX Prozone', city:'Coimbatore', area:'Sivanandapuram', price:190, times:['11:10 AM','2:30 PM','6:45 PM','9:50 PM'], info:'Recliners • Snacks • Wheelchair access' },
  { id:'kg', name:'KG Cinemas', city:'Coimbatore', area:'Race Course', price:170, times:['10:50 AM','2:05 PM','5:30 PM','9:15 PM'], info:'Central location • Food & beverages' },
  { id:'spi', name:'SPI The Cinema', city:'Coimbatore', area:'RS Puram', price:210, times:['9:40 AM','1:15 PM','6:10 PM','10:20 PM'], info:'Premium screen • Digital projection' },
  { id:'escape', name:'Escape Cinemas', city:'Chennai', area:'Royapettah', price:240, times:['10:10 AM','1:40 PM','6:30 PM','10:00 PM'], info:'Premium experience • Cafe • Parking' },
  { id:'palazzo', name:'Palazzo', city:'Chennai', area:'Vadapalani', price:260, times:['11:00 AM','2:20 PM','6:50 PM','10:30 PM'], info:'Large format • Recliners • Food court' }
];

const offers = [
  { code:'CINE50', title:'₹50 off on your first booking', text:'Get ₹50 off when your ticket total is ₹300 or more.' },
  { code:'WEEKDAY20', title:'20% weekday savings', text:'Make Monday to Thursday movie nights a little lighter on the wallet.' },
  { code:'PAIR99', title:'Movie date combo', text:'Special snack add-on price when you book 2 or more seats.' },
  { code:'STUDENT15', title:'Student movie night', text:'A demo student offer for selected shows and theatres.' }
];

const cities = ['Coimbatore','Chennai','Madurai','Tiruchirappalli','Salem','Tiruppur','Erode','Vellore','Bengaluru','Kochi','Hyderabad'];
const $ = (sel, root=document) => root.querySelector(sel);
const $$ = (sel, root=document) => [...root.querySelectorAll(sel)];
const state = {
  heroIndex: 0,
  selectedMovie: null,
  selectedDate: null,
  selectedTheatre: null,
  selectedTime: null,
  seats: [],
  couponCode: '',
  discount: 0
};
const refs = {
  upcomingGrid: $('#upcomingGrid'),cityButton:$('#cityButton'), cityMenu:$('#cityMenu'), cityFilter:$('#cityFilter'), cityList:$('#cityList'), cityLabel:$('#cityLabel'),
  movieGrid:$('#movieGrid'), movieSearch:$('#movieSearch'), genreFilter:$('#genreFilter'), movieEmpty:$('#movieEmpty'),
  theatreGrid:$('#theatreGrid'), theatreCity:$('#theatreCity'), theatreNote:$('#theatreNote'), offerGrid:$('#offerGrid'), toast:$('#toast')
};

const escapeHtml = (value='') => String(value).replace(/[&<>'"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));
const money = n => `₹${Number(n).toLocaleString('en-IN')}`;
const getCity = () => localStorage.getItem('cinebook_city') || 'Coimbatore';
const setBodyLock = locked => document.body.classList.toggle('modal-open', locked);

function showToast(message){
  refs.toast.textContent = message; refs.toast.classList.add('show');
  clearTimeout(showToast.t); showToast.t=setTimeout(()=>refs.toast.classList.remove('show'),2200);
}

function setModal(id, open){
  const el = document.getElementById(id); if(!el) return;
  el.hidden=!open; setBodyLock(open || $$('.modal:not([hidden])').length>0);
}

function renderCities(filter=''){
  const q=filter.trim().toLowerCase();
  refs.cityList.innerHTML=cities.filter(c=>c.toLowerCase().includes(q)).map(c=>`<button type="button" data-city="${c}" class="${c===getCity()?'chosen':''}">${c}<span>${c===getCity()?'✓':''}</span></button>`).join('') || '<p class="subtle city-empty">No city found</p>';
}

function chooseCity(city){
  localStorage.setItem('cinebook_city',city); refs.cityLabel.textContent=city; refs.cityMenu.hidden=true; renderCities(); renderTheatres();
  if(state.selectedMovie && !$('#movieModal').hidden) renderMovieTheatres(); showToast(`Location changed to ${city}`);
}

function renderHero(){
  const movie=movies[state.heroIndex];
  $('#heroTitle').textContent=movie.title;
  $('#heroMeta').textContent=`${movie.cert} • ${movie.dur} • ${movie.genres.join(', ')} • ${movie.lang}`;
  $('#heroDescription').textContent=movie.desc; $('#heroRating').textContent=`★ ${movie.rating}/10`;
  $('.hero').style.setProperty('--hero-c1', movie.c1); $('.hero').style.setProperty('--hero-c2', movie.c2);
  $('#heroDots').innerHTML=movies.slice(0,4).map((_,i)=>`<button aria-label="Show featured movie ${i+1}" data-hero="${i}" class="${i===state.heroIndex?'active':''}"></button>`).join('');
}

function renderMovies(){
  const q=refs.movieSearch.value.trim().toLowerCase(), genre=refs.genreFilter.value;
  const filtered=movies.filter(m => (!q || `${m.title} ${m.genres.join(' ')} ${m.lang}`.toLowerCase().includes(q)) && (genre==='all' || m.genres.includes(genre)));
  refs.movieGrid.innerHTML=filtered.map(m=>`
    <article class="movie-card" tabindex="0" data-movie="${m.id}">
      <div class="poster" style="--c1:${m.c1};--c2:${m.c2}">
        <span class="poster-cert">${m.cert}</span><div class="poster-mark">CB</div><h3>${m.title}</h3><p>${m.lang}</p>
      </div>
      <div class="movie-card-body"><div><h3>${m.title}</h3><p>${m.genres.join(' • ')}</p></div><span class="card-rating">★ ${m.rating}</span></div>
    </article>`).join('');
  refs.movieEmpty.hidden=filtered.length!==0;
}

function renderTheatres(){
  const city=getCity(); refs.theatreCity.textContent=city; const local=theatres.filter(t=>t.city===city); const list=local.length?local:theatres;
  refs.theatreNote.textContent=local.length?'Choose a theatre to start your booking.':`No listed theatres in ${city} yet, so we are showing all demo theatres.`;
  refs.theatreGrid.innerHTML=list.map(t=>`
    <article class="theatre-card"><div class="theatre-main"><div><h3>${t.name}</h3><p>${t.area}, ${t.city}</p><small>${t.info}</small></div><strong>${money(t.price)}<small>/seat</small></strong></div>
    <div class="time-row">${t.times.map(time=>`<button data-quick-theatre="${t.id}" data-time="${time}">${time}</button>`).join('')}</div></article>`).join('');
}

function renderOffers(){
  refs.offerGrid.innerHTML=offers.map((o,i)=>`<article class="offer-card offer-${i+1}"><span>OFFER ${String(i+1).padStart(2,'0')}</span><h3>${o.title}</h3><p>${o.text}</p><div><code>${o.code}</code><button data-copy="${o.code}">Copy code</button></div></article>`).join('');
}

function nextDates(){
  return Array.from({length:5},(_,i)=>{ const d=new Date(); d.setDate(d.getDate()+i); return {key:d.toISOString().slice(0,10), day:d.toLocaleDateString('en-IN',{weekday:'short'}), date:d.getDate(), month:d.toLocaleDateString('en-IN',{month:'short'})}; });
}

function openMovie(id){
  state.selectedMovie=movies.find(m=>m.id===id) || movies[0]; state.selectedDate=nextDates()[0].key;
  const m=state.selectedMovie; $('#modalMovieTitle').textContent=m.title; $('#modalMovieMeta').textContent=`${m.cert} • ${m.dur} • ${m.genres.join(', ')} • ${m.lang} • ★ ${m.rating}/10`; $('#modalMovieDescription').textContent=m.desc;
  $('#modalPoster').style.background=`linear-gradient(145deg, ${m.c1}, ${m.c2})`; $('#modalPoster').innerHTML=`<span>${m.cert}</span><strong>${m.title}</strong><small>${m.lang}</small>`;
  $('#dateStrip').innerHTML=nextDates().map((d,i)=>`<button class="${i===0?'active':''}" data-date="${d.key}"><small>${d.day}</small><strong>${d.date}</strong><small>${d.month}</small></button>`).join('');
  renderMovieTheatres(); setModal('movieModal',true);
}

function renderMovieTheatres(){
  const city=getCity(); const local=theatres.filter(t=>t.city===city); const list=local.length?local:theatres;
  $('#modalTheatres').innerHTML=`${!local.length?`<p class="modal-note">No theatres listed in ${city}; showing all demo theatres.</p>`:''}<div class="modal-theatre-list">${list.map(t=>`<article><div><h3>${t.name}</h3><p>${t.area}, ${t.city} • ${money(t.price)}/seat</p></div><div class="time-row">${t.times.map(time=>`<button data-show-theatre="${t.id}" data-show-time="${time}">${time}</button>`).join('')}</div></article>`).join('')}</div>`;
}

function bookingKey(){ return `${state.selectedMovie.id}|${state.selectedTheatre.id}|${state.selectedDate}|${state.selectedTime}`; }
function fakeBooked(){
  const pools=[['A3','A7','B5','C2','D8','F4'],['A1','B2','B9','C6','E4','G8'],['A9','B3','C4','D5','F7','H2']];
  const sum=[...bookingKey()].reduce((a,c)=>a+c.charCodeAt(0),0); return pools[sum%pools.length];
}
function storedBooked(){ try{return JSON.parse(localStorage.getItem('cinebook_booked')||'{}')}catch{return {}} }

function openSeats(theatreId,time){
  if(!state.selectedMovie) state.selectedMovie=movies[0]; state.selectedTheatre=theatres.find(t=>t.id===theatreId); state.selectedTime=time; state.seats=[];
  if(!state.selectedDate) state.selectedDate=nextDates()[0].key;
  const date=new Date(state.selectedDate+'T12:00:00'); $('#seatTitle').textContent=`${state.selectedMovie.title} — ${state.selectedTheatre.name}`;
  $('#seatMeta').textContent=`${date.toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'})} • ${time} • ${money(state.selectedTheatre.price)} per seat`;
  renderSeats(); setModal('movieModal',false); setModal('seatModal',true);
}

function renderSeats(){
  const bookedMap=storedBooked(); const booked=new Set([...(bookedMap[bookingKey()]||[]),...fakeBooked()]);
  $('#seatMap').innerHTML='ABCDEFGH'.split('').map(row=>`<div class="seat-row"><span>${row}</span>${Array.from({length:10},(_,i)=>{const s=`${row}${i+1}`;return `${i===5?'<i class="aisle"></i>':''}<button class="seat ${booked.has(s)?'booked':''} ${state.seats.includes(s)?'selected':''}" data-seat="${s}" ${booked.has(s)?'disabled':''}>${i+1}</button>`}).join('')}<span>${row}</span></div>`).join('');
  $('#selectedSeatText').textContent=state.seats.length?state.seats.join(', '):'None'; $('#seatTotal').textContent=money(state.seats.length*state.selectedTheatre.price); $('#seatProceed').disabled=!state.seats.length;
}
function openSummary() {
  state.couponCode = "";
  state.discount = 0;

  const date = new Date(`${state.selectedDate}T12:00:00`);

  $("#bookingSummary").innerHTML = `
    <div
      class="summary-poster"
      style="
        --c1: ${state.selectedMovie.c1};
        --c2: ${state.selectedMovie.c2};
      "
    >
      ${state.selectedMovie.title}
    </div>

    <dl>
      <div>
        <dt>Movie</dt>
        <dd>${state.selectedMovie.title}</dd>
      </div>

      <div>
        <dt>Theatre</dt>
        <dd>${state.selectedTheatre.name}</dd>
      </div>

      <div>
        <dt>Date and time</dt>
        <dd>
          ${date.toLocaleDateString("en-IN")}
          • ${state.selectedTime}
        </dd>
      </div>

      <div>
        <dt>Seats</dt>
        <dd>${state.seats.join(", ")}</dd>
      </div>
    </dl>
  `;

  const totalElement = document.getElementById("summaryTotal");

  if (totalElement) {
    totalElement.textContent = money(getFinalTotal());
  }

  setModal("seatModal", false);
  setModal("summaryModal", true);
}

function validateField(input, rule, message){
  const ok=rule(input.value.trim()); const error=input.parentElement.querySelector('.field-error'); error.textContent=ok?'':message; input.classList.toggle('invalid',!ok); return ok;
}

function makeId(){ const chars='ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; return 'CB'+Array.from({length:6},()=>chars[Math.floor(Math.random()*chars.length)]).join(''); }

function completeBooking(form, payment = {}) {
  const name = form.elements.name.value.trim();
  const email = form.elements.email.value.trim();
  const phone = form.elements.phone.value.trim();

  const bookingId = makeId();

  const record = {
    id: bookingId,
    movieId: state.selectedMovie.id,
    movie: state.selectedMovie.title,
    theatreId: state.selectedTheatre.id,
    theatre: state.selectedTheatre.name,
    city: state.selectedTheatre.city,
    date: state.selectedDate,
    time: state.selectedTime,
    seats: [...state.seats],
    name,
    email,
    phone,
    paymentMethod: payment.paymentMethod || 'upi',
    upiId: payment.upiId || '',
    total: getFinalTotal(),
    couponCode: state.couponCode,
    discount: state.discount,
  };

  const booked = storedBooked();

  booked[bookingKey()] = [
    ...new Set([
      ...(booked[bookingKey()] || []),
      ...state.seats
    ])
  ];

  localStorage.setItem(
    'cinebook_booked',
    JSON.stringify(booked)
  );

  const bookings = JSON.parse(
    localStorage.getItem('cinebook_bookings') || '[]'
  );

  bookings.push(record);

  localStorage.setItem(
    'cinebook_bookings',
    JSON.stringify(bookings)
  );

  localStorage.setItem(
    'cinebook_last',
    JSON.stringify(record)
  );

  renderTicket(record);

  setModal('summaryModal', false);
  setModal('ticketModal', true);

  form.reset();
}

function renderTicket(booking) {
  const date = new Date(`${booking.date}T12:00:00`);

  $('#ticketCard').innerHTML = `
    <div class="ticket-top">
      <div class="footer-brand">
        <span>CINE</span><b>BOOK</b>
      </div>
      <strong>★ CINEMA TICKET ★</strong>
    </div>

    <div class="ticket-main">
      <small>STANDARD MOVIE TICKET</small>

      <h3>${escapeHtml(booking.movie)}</h3>

      <p>
        THEATRE: ${escapeHtml(booking.theatre)}
        &nbsp; / &nbsp;
        CITY: ${escapeHtml(booking.city)}
      </p>

      <div class="ticket-grid">
        <div>
          <small>DATE</small>
          <strong>
            ${date.toLocaleDateString('en-IN', {
              day: '2-digit',
              month: 'short',
              year: 'numeric'
            })}
          </strong>
        </div>

        <div>
          <small>TIME</small>
          <strong>${escapeHtml(booking.time)}</strong>
        </div>

        <div>
          <small>SEATS</small>
          <strong>${booking.seats.join(', ')}</strong>
        </div>

        <div>
          <small>PRICE PAID</small>
          <strong>₹${Number(booking.total).toLocaleString('en-IN')}</strong>
        </div>
      </div>
    </div>

    <div class="ticket-bottom">
      <div>
        <small>BOOKING ID</small>
        <strong>${escapeHtml(booking.id)}</strong>
      </div>

      <div>
        <small>PAYMENT</small>
        <strong>
          ${booking.paymentMethod === 'upi'
            ? `UPI: ${escapeHtml(booking.upiId)}`
            : escapeHtml(booking.paymentMethod)}
        </strong>
      </div>

      <div class="barcode">
        ||| || |||| | ||| ||||
      </div>
    </div>
  `;
}

function initFilters(){
  const genres=[...new Set(movies.flatMap(m=>m.genres))].sort(); refs.genreFilter.innerHTML='<option value="all">All genres</option>'+genres.map(g=>`<option>${g}</option>`).join('');
}
function wireEvents(){
  $('#themeToggle').addEventListener('click',toggleTheme);
  $('#menuBtn').addEventListener('click',()=>{const open=$('#navLinks').classList.toggle('open');$('#navActions').classList.toggle('open',open);$('#menuBtn').setAttribute('aria-expanded',open)});
  $$('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    $$('.nav-links a').forEach(item => {
      item.classList.remove('active');
    });

    link.classList.add('active');

    $('#navLinks').classList.remove('open');
    $('#navActions').classList.remove('open');
  });
  });

  $('#applyCoupon').addEventListener('click', applyCoupon);

refs.upcomingGrid.addEventListener('click', event => {
  const button = event.target.closest('[data-reminder]');

  if (!button) return;

  const movieId = button.dataset.reminder;
  const reminders = JSON.parse(
    localStorage.getItem('cinebook_reminders') || '[]'
  );

  if (!reminders.includes(movieId)) {
    reminders.push(movieId);
    localStorage.setItem(
      'cinebook_reminders',
      JSON.stringify(reminders)
    );

    button.textContent = '✓ Reminder saved';
    showToast('Reminder saved successfully');
  }
});
  
  $('#searchToggle').addEventListener('click',()=>{ $('.search-wrap').classList.toggle('open'); if($('.search-wrap').classList.contains('open')) $('#navSearch').focus(); });
  $('#navSearch').addEventListener('keydown',e=>{if(e.key==='Enter'){refs.movieSearch.value=e.target.value; renderMovies(); location.hash='movies';}});
  refs.cityButton.addEventListener('click',e=>{e.stopPropagation();refs.cityMenu.hidden=!refs.cityMenu.hidden;if(!refs.cityMenu.hidden){refs.cityFilter.value='';renderCities();refs.cityFilter.focus();}});
  refs.cityFilter.addEventListener('input',e=>renderCities(e.target.value)); refs.cityList.addEventListener('click',e=>{const b=e.target.closest('[data-city]');if(b)chooseCity(b.dataset.city)});
  document.addEventListener('click',e=>{if(!e.target.closest('.city-wrap'))refs.cityMenu.hidden=true});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){refs.cityMenu.hidden=true; $$('.modal:not([hidden])').forEach(m=>m.hidden=true);$('#trailerPanel').hidden=true;setBodyLock(false)}});
  $('#changeCityBtn').addEventListener('click',()=>{refs.cityMenu.hidden=false;refs.cityFilter.focus();window.scrollTo({top:0,behavior:'smooth'})});
  refs.movieSearch.addEventListener('input',renderMovies); refs.genreFilter.addEventListener('change',renderMovies);
  refs.movieGrid.addEventListener('click',e=>{const c=e.target.closest('[data-movie]');if(c)openMovie(c.dataset.movie)}); refs.movieGrid.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.closest('[data-movie]'))openMovie(e.target.closest('[data-movie]').dataset.movie)});
  $('#heroDots').addEventListener('click',e=>{const b=e.target.closest('[data-hero]');if(b){state.heroIndex=Number(b.dataset.hero);renderHero()}}); $('#heroBook').addEventListener('click',()=>openMovie(movies[state.heroIndex].id));
  $('#heroTrailer').addEventListener('click',()=>{$('#trailerText').textContent=`${movies[state.heroIndex].title} — Trailer Preview`;$('#trailerPanel').hidden=false}); $('#closeTrailer').addEventListener('click',()=>$('#trailerPanel').hidden=true);
  refs.theatreGrid.addEventListener('click',e=>{const b=e.target.closest('[data-quick-theatre]');if(b){state.selectedMovie=movies[0];state.selectedDate=nextDates()[0].key;openSeats(b.dataset.quickTheatre,b.dataset.time)}});
  refs.offerGrid.addEventListener('click',async e=>{const b=e.target.closest('[data-copy]');if(!b)return;try{await navigator.clipboard.writeText(b.dataset.copy)}catch{const t=document.createElement('textarea');t.value=b.dataset.copy;document.body.append(t);t.select();document.execCommand('copy');t.remove()}showToast(`${b.dataset.copy} copied`)});
  $('#dateStrip').addEventListener('click',e=>{const b=e.target.closest('[data-date]');if(!b)return;state.selectedDate=b.dataset.date;$$('[data-date]',$('#dateStrip')).forEach(x=>x.classList.toggle('active',x===b))});
  $('#modalTheatres').addEventListener('click',e=>{const b=e.target.closest('[data-show-theatre]');if(b)openSeats(b.dataset.showTheatre,b.dataset.showTime)});
  $('#seatMap').addEventListener('click',e=>{const b=e.target.closest('[data-seat]');if(!b||b.disabled)return;const s=b.dataset.seat;if(state.seats.includes(s))state.seats=state.seats.filter(x=>x!==s);else if(state.seats.length<8)state.seats.push(s);else return showToast('You can select up to 8 seats');renderSeats()});
  $('#seatProceed').addEventListener('click',openSummary);
  $('#checkoutForm').addEventListener('submit', e => {
  e.preventDefault();

  const form = e.currentTarget;
  const name = form.elements.name.value.trim();
  const email = form.elements.email.value.trim();
  const phone = form.elements.phone.value.trim();
  const upiId = form.elements.upiId.value.trim();
  const paymentMethod = form.elements.paymentMethod.value;

  const validName = validateField(
    form.elements.name,
    value => value.length >= 3,
    'Enter at least 3 characters'
  );

  const validEmail = validateField(
    form.elements.email,
    value => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
    'Enter a valid email address'
  );

  const validPhone = validateField(
    form.elements.phone,
    value => /^[6-9]\d{9}$/.test(value),
    'Enter a valid Indian mobile number'
  );

  const validUpi = validateField(
    form.elements.upiId,
    value => /^[\w.-]+@[\w.-]+$/.test(value),
    'Enter a valid UPI ID'
  );

  if (
    validName &&
    validEmail &&
    validPhone &&
    validUpi
  ) {
    completeBooking(form, {
      paymentMethod,
      upiId
    });
  }
});
  $('#signInBtn').addEventListener('click',()=>localStorage.getItem('cinebook_user')?setModal('accountModal',true):setModal('loginModal',true));
  $('#accountLoginButton').addEventListener('click',()=>{setModal('accountModal',false);setModal('loginModal',true)});
  $('#loginForm').addEventListener('submit',e=>{e.preventDefault();const f=e.currentTarget;const ok=validateField(f.elements.phone,v=>/^[6-9]\d{9}$/.test(v),'Enter a valid 10-digit mobile number');if(ok){localStorage.setItem('cinebook_user',f.elements.phone.value.trim());$('#signInBtn').textContent='Account';setModal('loginModal',false);showToast('Welcome to CineBook');f.reset()}});
  $$('#loginModal [data-demo-login]').forEach(button=>button.addEventListener('click',()=>{localStorage.setItem('cinebook_user',button.dataset.demoLogin);$('#signInBtn').textContent='Account';setModal('loginModal',false);showToast(`Continued with ${button.dataset.demoLogin}`)}));
  $('#printTicket').addEventListener('click',()=>window.print()); $('#backHome').addEventListener('click',()=>{setModal('ticketModal',false);location.hash='home';window.scrollTo({top:0,behavior:'smooth'})});
  document.addEventListener('click',e=>{if(e.target.matches('[data-close-modal]'))setModal('movieModal',false);if(e.target.matches('[data-close-seat]'))setModal('seatModal',false);if(e.target.matches('[data-close-summary]'))setModal('summaryModal',false);if(e.target.matches('[data-close-ticket]'))setModal('ticketModal',false);if(e.target.matches('[data-close-login]'))setModal('loginModal',false);if(e.target.matches('[data-close-account]'))setModal('accountModal',false)});
  window.addEventListener('scroll',()=>$('#topbar').classList.toggle('scrolled',window.scrollY>18));
}
function init() {
  refs.cityLabel.textContent = getCity();

  initFilters();
  renderUpcoming();
  renderCities();
  renderHero();
  renderMovies();
  renderTheatres();
  renderOffers();
  applyTheme();
  wireEvents();
}

document.addEventListener("DOMContentLoaded", init);

function applyTheme() {
  const theme = localStorage.getItem("cinebook_theme") || "dark";

  document.body.classList.toggle(
    "light-theme",
    theme === "light"
  );

  const themeButton = document.getElementById("themeToggle");

  if (themeButton) {
    themeButton.textContent =
      theme === "light" ? "🌙 Dark" : "☀️ Light";
  }
}

function toggleTheme() {
  const currentTheme =
    document.body.classList.contains("light-theme")
      ? "light"
      : "dark";

  const newTheme =
    currentTheme === "light" ? "dark" : "light";

  localStorage.setItem("cinebook_theme", newTheme);
  applyTheme();
}

document
  .getElementById("themeToggle")
  .addEventListener("click", toggleTheme);

  function renderUpcoming() {
  refs.upcomingGrid.innerHTML = upcomingMovies.map(movie => `
    <article class="upcoming-card">
      <div
        class="upcoming-poster"
        style="--c1:${movie.c1}; --c2:${movie.c2};">
        <span>COMING SOON</span>
        <h3>${movie.title}</h3>
      </div>

      <div class="upcoming-content">
        <h3>${movie.title}</h3>
        <p>${movie.genre} • ${movie.lang}</p>
        <small>${movie.release}</small>

        <button
          class="reminder-btn"
          data-reminder="${movie.id}">
          🔔 Remind me
        </button>
      </div>
    </article>
  `).join('');
}

function getSubtotal() {
  return state.seats.length * state.selectedTheatre.price;
}

function getFinalTotal() {
  return Math.max(0, getSubtotal() - state.discount);
}

function applyCoupon() {
  const input = $('#couponCode');
  const result = $('#couponResult');
  const code = input.value.trim().toUpperCase();
  const subtotal = getSubtotal();

  state.couponCode = '';
  state.discount = 0;

  if (!code) {
    result.textContent = 'Enter a coupon code.';
    result.className = 'coupon-result error';
    return;
  }

  if (code === 'CINE50') {
    if (subtotal < 300) {
      result.textContent = 'CINE50 requires a minimum booking of ₹300.';
      result.className = 'coupon-result error';
      return;
    }

    state.discount = 50;
  } else if (code === 'WEEKDAY20') {
    state.discount = Math.round(subtotal * 0.20);
  } else if (code === 'STUDENT15') {
    state.discount = Math.round(subtotal * 0.15);
  } else if (code === 'PAIR99') {
    if (state.seats.length < 2) {
      result.textContent = 'PAIR99 requires at least 2 seats.';
      result.className = 'coupon-result error';
      return;
    }

    state.discount = Math.max(0, subtotal - 99);
  } else {
    result.textContent = 'Invalid coupon or token.';
    result.className = 'coupon-result error';
    return;
  }

  state.couponCode = code;

  result.textContent =
    `${code} applied. You saved ${money(state.discount)}.`;

  result.className = 'coupon-result success';

  $('#summaryTotal').textContent = money(getFinalTotal());
}