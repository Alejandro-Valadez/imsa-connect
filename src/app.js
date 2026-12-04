(() => {
'use strict';

/* Helpers */
const $ = (selector, root = document) => root.querySelector(selector);
const escape = value => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const paths = {
  home: 'M3 10 12 3l9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z',
  compass: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20ZM16 8l-2.5 5.5L8 16l2.5-5.5Z',
  users: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M17 3a4 4 0 0 1 0 8m3 10v-2a4 4 0 0 0-3-3.87',
  calendar: 'M8 2v4m8-4v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z',
  message: 'M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z',
  user: 'M20 21v-2a7 7 0 0 0-14 0v2M13 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8',
  bookmark: 'M6 3h12v18l-6-4-6 4Z',
  link: 'M10 13a5 5 0 0 0 7 .5l3-3a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7-.5l-3 3a5 5 0 0 0 7 7l2-2',
  search: 'M10.5 18a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15ZM16 16l5 5',
  bell: 'M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4',
  arrow: 'M4 12h16m-6-6 6 6-6 6',
  chevron: 'm9 5 7 7-7 7',
  pin: 'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0ZM12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6',
  tack: 'M9 3h6l-1 6 3 3v2H7v-2l3-3ZM12 14v7',
  clock: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20ZM12 6v6l4 2',
  sparkles: 'm12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5Z',
  box: 'm3 6 9-4 9 4-9 4Zm0 0v12l9 4 9-4V6M12 10v12M7 4l9 4',
  shield: 'm12 2 8 4v6c0 5-8 10-8 10S4 17 4 12V6ZM8 12l3 3 5-6',
  check: 'm5 12 4 4L19 6',
  plus: 'M12 5v14M5 12h14',
  x: 'm6 6 12 12M6 18 18 6',
  heart: 'M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z',
  chart: 'M4 3v18h17M8 16v-4m5 4V7m5 9v-7',
  play: 'm8 4 12 8-12 8Z',
  info: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20ZM12 11v6m0-10v.1',
  send: 'm22 2-7 20-4-9-9-4ZM22 2 11 13',
  logout: 'M9 3H3v18h6m5-5 4-4-4-4M8 12h13'
};
const icon = (name, cls = '') => `<svg class="icon ${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[name] || paths.info}"/></svg>`;
const btn = (label, action, cls = '', extra = '') => `<button class="btn ${cls}" data-action="${action}" ${extra}>${label}</button>`;
const avatar = (text, cls = '') => `<span class="avatar ${cls}" aria-hidden="true">${text}</span>`;

/* Dates: the demo is pinned to Friday, November 6, 2026 */
const TODAY = new Date(2026, 10, 6);
const fmt = {
  short: new Intl.DateTimeFormat('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
  long: new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'long', day: 'numeric' }),
  time: new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit' }),
  month: new Intl.DateTimeFormat('en-US', { month: 'short' })
};
const at = value => new Date(value);
const isToday = date => date.toDateString() === TODAY.toDateString();
const when = e => `${isToday(at(e.start)) ? 'Today' : fmt.short.format(at(e.start))}, ${fmt.time.format(at(e.start))}`;
const timeRange = e => fmt.time.formatRange(at(e.start), at(e.end));
const dateTile = date => `<span class="date-tile" aria-hidden="true"><span>${fmt.month.format(date)}</span><strong>${date.getDate()}</strong></span>`;

/* Sample content */
const images = { chicago: '__IMAGE_chicago__' };
const chicagoImg = () => `<img src="${images.chicago}" alt="Downtown Chicago and the Chicago Theatre sign" width="900" height="600">`;
const interests = ['Technology', 'Basketball', 'Art & design', 'Photography', 'Music', 'Volunteering', 'Gaming', 'Outdoors'];
const events = [
  { id: 'museum', title: 'Chicago museum day', category: 'Trips', interest: 'Photography', start: '2026-11-14T09:00', end: '2026-11-14T17:00', location: 'Chicago, transport to be confirmed', host: 'Residence Life', base: 36, type: 'interest', poster: 'photo',
    desc: 'A Saturday at a Chicago museum, lunch with other students, and an afternoon downtown. Residence Life wants to know who would go before planning it.',
    details: 'Residence Life would confirm the museum, cost, transport, permissions, and capacity before registration opens.' },
  { id: 'basketball', title: 'Open gym', category: 'Sports', interest: 'Basketball', start: '2026-11-06T19:00', end: '2026-11-06T20:30', location: 'Main gym', host: 'Student Recreation', base: 18, type: 'join', poster: { words: 'Open gym', stock: 'marigold' },
    desc: 'Pickup basketball for every skill level. Come with your hall or come alone; teams form at the door.',
    details: 'Wear gym shoes and bring water.' },
  { id: 'makers', title: 'Makers open studio', category: 'Clubs', interest: 'Technology', start: '2026-11-07T14:00', end: '2026-11-07T16:00', location: 'Innovation studio', host: 'Makers Collective', base: 24, type: 'join', poster: { words: 'Make stuff', stock: 'sky' },
    desc: 'Two hours of open studio time. Bring a project, find a teammate, or start something with a starter kit.',
    details: 'Materials provided. No membership or experience needed.' },
  { id: 'games', title: 'Board game night', category: 'Social', interest: 'Gaming', start: '2026-11-06T20:00', end: '2026-11-06T22:00', location: 'Student union', host: 'Campus Activities', base: 42, type: 'join', poster: { words: 'Game night', stock: 'pink' },
    desc: 'Board games and snacks to end the week. Pick a table and learn a new game.',
    details: 'Games and snacks provided. Stay ten minutes or all night.' },
  { id: 'photo', title: 'Campus photo walk', category: 'Creative', interest: 'Photography', start: '2026-11-08T15:30', end: '2026-11-08T16:30', location: 'Main entrance', host: 'Photography Society', base: 12, type: 'join', poster: { words: 'Look again', stock: 'mint' },
    desc: 'An hour photographing familiar parts of campus from new angles. Phone cameras work fine.',
    details: 'The walk stays on campus and ends with a quick photo share.' },
  { id: 'volunteer', title: 'Care kit build', category: 'Service', interest: 'Volunteering', start: '2026-11-10T16:00', end: '2026-11-10T17:30', location: 'Community commons', host: 'IMSA Gives', base: 21, type: 'join', poster: { words: 'Do good', stock: 'lime' },
    desc: 'Assemble care kits for a local community partner. Supplies provided.',
    details: 'Service-hour eligibility would need school confirmation.' }
];
const clubs = [
  { id: 'makers', name: 'Makers Collective', initials: 'MC', stock: 'sky', category: 'Technology', count: 64, desc: 'Hardware, code, and side projects, with open studio time every week.', meet: 'Saturdays, Innovation studio' },
  { id: 'photo', name: 'Photography Society', initials: 'PS', stock: 'mint', category: 'Photography', count: 38, desc: 'Photo walks, monthly challenges, and friendly critiques.', meet: 'Sundays, Main entrance' },
  { id: 'music', name: 'The Sound Collective', initials: 'SC', stock: 'lilac', category: 'Music', count: 52, desc: 'Musicians and producers. Jam sessions and a shared weekend playlist.', meet: 'Wednesdays, Music room' },
  { id: 'service', name: 'IMSA Gives', initials: 'IG', stock: 'lime', category: 'Volunteering', count: 81, desc: 'Service projects with local partners most weeks.', meet: 'Tuesdays, Community commons' },
  { id: 'art', name: 'Creative Company', initials: 'CC', stock: 'pink', category: 'Art & design', count: 43, desc: 'Drawing, design, and art projects with no grades attached.', meet: 'Thursdays, Art studio' },
  { id: 'outdoor', name: 'Outside Club', initials: 'OC', stock: 'marigold', category: 'Outdoors', count: 47, desc: 'Campus walks and ideas for weekend outdoor trips.', meet: 'Sundays, Campus paths' }
];
const channels = {
  makers: { title: 'Makers Collective', sub: 'Club chat, 65 members', initials: 'MC', messages: [['JT', 'Jordan T.', 'Reminder: open studio tomorrow at 2. Bring a project or just show up.'], ['SK', 'Sam K.', 'I’m bringing a tiny robot that mostly drives in circles. Progress.']] },
  hall: { title: 'Hall chat', sub: 'Your hall, sample conversation', initials: 'HL', messages: [['RL', 'Residence Life', 'Hall hangout at 6 tonight. Come by, grab a snack, and tell us what you want to do this month.'], ['MR', 'Morgan R.', 'Board games? I can bring a few.']] },
  music: { title: 'Music lounge', sub: 'Interest group, sample conversation', initials: 'ML', messages: [['AP', 'Alex P.', 'Making a playlist for the weekend. What’s one song you’d add?'], ['JT', 'Jordan T.', 'Anything we can all sing along to.']] }
};
const channelBlurb = { makers: 'Club chat', hall: 'Your hall', music: 'Interest group' };

/* State */
const STORAGE_KEY = 'imsa-connect-demo-v1';
const defaultState = () => ({ version: 1, interests: ['Technology', 'Basketball', 'Music'], saved: [], joined: [], trip: false, poll: null, clubs: ['makers'], liked: false, name: 'Alejandro Valadez', bio: 'Curious about tech. Always up for a good idea and a pickup game.', messages: { makers: [], hall: [], music: [] }, planned: false });
let state = defaultState();
try {
  const raw = JSON.parse(localStorage.getItem(STORAGE_KEY));
  if (raw?.version === 1) {
    state = { ...state, ...raw };
    for (const key of ['interests', 'saved', 'joined', 'clubs']) if (!Array.isArray(state[key])) state[key] = defaultState()[key];
    if (!state.messages || typeof state.messages !== 'object') state.messages = defaultState().messages;
    for (const key of Object.keys(channels)) if (!Array.isArray(state.messages[key])) state.messages[key] = [];
  }
} catch {}
let mode = 'student', page = 'home', filter = 'For you', channel = 'makers', tour = -1, modalEvent = null, toastTimer;
const persist = () => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {} };
const firstName = () => escape(state.name.split(' ')[0] || 'there');
const initials = () => escape(state.name.split(' ').filter(Boolean).slice(0, 2).map(s => s[0]).join('').toUpperCase());
const eventCount = e => e.base + (e.type === 'interest' ? (state.trip ? 1 : 0) : (state.joined.includes(e.id) ? 1 : 0));
const tripCount = () => eventCount(events[0]);
const pollTotal = () => 83 + (state.poll ? 1 : 0);

/* Navigation */
const nav = [['home', 'home', 'Home'], ['discover', 'compass', 'Events & trips'], ['clubs', 'users', 'Clubs'], ['calendar', 'calendar', 'Calendar'], ['messages', 'message', 'Messages']];
const personalNav = [['profile', 'user', 'Profile'], ['saved', 'bookmark', 'Saved'], ['connections', 'link', 'Connections']];
const staffNav = [['staff', 'chart', 'Overview'], ['planning', 'calendar', 'Trip planning'], ['connections', 'link', 'Connections']];
const studentPages = [...nav, ...personalNav].map(([id]) => id);
const staffPages = staffNav.map(([id]) => id);

function readHash() {
  const [m, p] = location.hash.slice(1).split('/');
  if (m === 'kiosk') { mode = 'kiosk'; page = 'kiosk'; }
  else if (m === 'staff' && staffPages.includes(p)) { mode = 'staff'; page = p; }
  else if (m === 'student' && studentPages.includes(p)) { mode = 'student'; page = p; }
}
function writeHash() {
  const hash = mode === 'kiosk' ? '#kiosk' : `#${mode}/${page}`;
  if (location.hash !== hash) { try { history.replaceState(null, '', hash); } catch {} }
}

const brandMark = () => `<span class="brand-mark" aria-hidden="true">${icon('tack')}</span>`;
const brand = () => `<div class="brand">${brandMark()}<span class="brand-name">IMSA Connect</span></div>`;
function navItem([id, ic, label]) {
  const count = id === 'saved' && state.saved.length ? `<span class="nav-count count" data-count="saved">${state.saved.length}</span>` : '';
  return `<button class="nav-item ${page === id ? 'active' : ''}" data-action="nav" data-page="${id}" title="${label}" ${page === id ? 'aria-current="page"' : ''}>${icon(ic)}<span class="nav-text">${label}</span>${count}</button>`;
}
function sidebar() {
  const staffMode = mode === 'staff';
  const groups = staffMode ? [['Residence Life', staffNav]] : [['Campus', nav], ['You', personalNav]];
  return `<aside class="sidebar" aria-label="Sidebar">${brand()}
    <nav aria-label="Main navigation">${groups.map(([label, items]) => `<p class="nav-label">${label}</p><div class="nav-items">${items.map(navItem).join('')}</div>`).join('')}</nav>
    <div class="sidebar-bottom">${staffMode ? '' : `<button class="nav-item" data-action="guide" title="Ask Connect">${icon('message')}<span class="nav-text">Ask Connect</span></button>`}
      <div class="sidebar-user">${avatar(staffMode ? 'RL' : initials(), staffMode ? 'ink' : '')}<div><strong>${staffMode ? 'Residence Life' : escape(state.name)}</strong><small>${staffMode ? 'Staff view' : 'Student, Class of 2029'}</small></div></div>
    </div></aside>`;
}
function topbar() {
  const items = mode === 'staff' ? staffNav : [...nav, ...personalNav];
  return `<header class="topbar">
    <div class="topbar-start"><span class="mobile-brand">${brandMark()}</span><button class="search-trigger" data-action="search" aria-label="Search events and clubs">${icon('search')}<span class="search-text">Search events and clubs…</span><kbd>/</kbd></button></div>
    <div class="top-actions"><span class="concept-label"><i class="dot" aria-hidden="true"></i>Concept demo</span>${btn(`${icon('play')}<span class="btn-label">Guided tour</span>`, 'tour', 'small')}
      <label class="sr-only" for="view-select">Workspace view</label><select id="view-select" class="view-select"><option value="student" ${mode === 'student' ? 'selected' : ''}>Student view</option><option value="staff" ${mode === 'staff' ? 'selected' : ''}>Residence Life</option><option value="kiosk">Campus screen</option></select>
      <button class="icon-button bell" data-action="notifications" aria-label="Notifications, 3 new">${icon('bell')}<i class="notification-dot" aria-hidden="true"></i></button>${avatar(mode === 'staff' ? 'RL' : initials(), mode === 'staff' ? 'ink' : '')}</div>
  </header>
  <nav class="mobile-nav" aria-label="Sections">${items.map(([id, , label]) => `<button class="${page === id ? 'active' : ''}" data-action="nav" data-page="${id}" ${page === id ? 'aria-current="page"' : ''}>${label}</button>`).join('')}</nav>`;
}
const heading = (title, subtitle, extra = '') => `<div class="page-heading"><div><h1>${title}</h1><p>${subtitle}</p></div>${extra}</div>`;
const section = (title, sub = '', link = '', action = 'nav', extra = '') => `<div class="section-heading"><div><h2>${title}</h2>${sub ? `<p>${sub}</p>` : ''}</div>${link ? `<button class="text-link" data-action="${action}" ${extra}>${link}</button>` : ''}</div>`;
const footer = () => `<footer class="footer"><p>Concept by Alejandro Valadez. Names, counts, and events are sample data.</p><div class="footer-actions"><button data-action="about">About this concept</button><button data-action="reset">Reset demo</button></div></footer>`;

/* Event pieces */
function poster(e) {
  if (e.poster === 'photo') return `<span class="poster photo">${chicagoImg()}<span class="poster-host">${e.host}</span><span class="poster-words">Chicago</span><span class="poster-tabs"></span></span>`;
  return `<span class="poster stock-${e.poster.stock}"><span class="poster-host">${e.host}</span><span class="poster-words">${e.poster.words}</span><span class="poster-tabs"></span></span>`;
}
function responseButton(e, size = 'small') {
  const trip = e.type === 'interest';
  const active = trip ? state.trip : state.joined.includes(e.id);
  const label = trip ? (active ? `${icon('check')} Interested` : 'I’m interested') : (active ? `${icon('check')} Joined` : 'Join');
  const cls = trip ? (active ? 'interested' : 'signal') : (active ? 'success' : size === 'small' ? 'soft' : 'primary');
  return btn(label, trip ? 'trip' : 'join', `${size} ${cls}`, `data-id="${e.id}" aria-pressed="${active}"`);
}
function eventCard(e) {
  const saved = state.saved.includes(e.id);
  return `<article class="event-card">
    <div class="event-visual"><button class="event-art" data-action="event" data-id="${e.id}" aria-label="View ${e.title} details">${poster(e)}</button>
      <button class="save-btn ${saved ? 'saved' : ''}" data-action="save" data-id="${e.id}" aria-label="${saved ? `Remove ${e.title} from saved` : `Save ${e.title}`}" aria-pressed="${saved}">${icon('bookmark')}</button></div>
    <div class="event-body"><p class="event-meta">${when(e)}</p><h3><button class="event-title" data-action="event" data-id="${e.id}">${e.title}</button></h3>
      <p class="event-location">${icon('pin')}${e.location}</p>
      <div class="event-foot"><small><span class="count" data-count="ev-${e.id}">${eventCount(e)}</span> ${e.type === 'interest' ? 'interested' : 'going'}</small>${responseButton(e)}</div></div>
  </article>`;
}
function filterRow(homeRow = false) {
  const items = homeRow ? ['For you', 'All', 'Sports', 'Creative', 'Trips'] : ['For you', 'All', 'Sports', 'Clubs', 'Creative', 'Social', 'Trips', 'Service'];
  return `<div class="filters" role="group" aria-label="Filter events">${items.map(f => `<button class="chip ${filter === f ? 'active' : ''}" aria-pressed="${filter === f}" data-action="filter" data-filter="${f}">${f}</button>`).join('')}</div>`;
}
function filteredEvents(homeRow = false) {
  let rows;
  if (filter === 'For you') {
    rows = [...events].sort((a, b) => Number(state.interests.includes(b.interest)) - Number(state.interests.includes(a.interest)));
    if (homeRow) rows = rows.filter(e => e.id !== 'museum');
  } else rows = filter === 'All' ? events : events.filter(e => e.category === filter);
  return homeRow ? rows.slice(0, 3) : rows;
}
const interestList = () => state.interests.length ? state.interests.join(', ') : 'none picked yet';

/* Student pages */
function hero() {
  const e = events[0];
  return `<section class="hero" aria-labelledby="hero-title">
    <div class="hero-copy"><p class="hero-kicker">Proposed trip from Residence Life</p><h2 id="hero-title">Chicago museum day</h2>
      <p class="hero-desc">A Saturday at a Chicago museum with lunch downtown. Residence Life plans it if enough students want to go.</p>
      <p class="hero-count"><strong class="count" data-count="ev-museum">${eventCount(e)}</strong><span>students interested so far</span></p>
      <div class="hero-actions">${responseButton(e, '')}${btn('Explore the trip', 'event', 'on-dark', 'data-id="museum"')}</div></div>
    <div class="hero-media">${chicagoImg()}<span class="hero-stamp" aria-hidden="true">${fmt.short.format(at(e.start))}</span></div>
  </section>`;
}
function rail() {
  const total = pollTotal();
  const options = [['city', 'A day in Chicago', 36], ['movie', 'Campus movie night', 28], ['outdoor', 'An outdoor trip', 19]];
  const todayEvent = id => { const e = events.find(x => x.id === id); return `<li><time>${fmt.time.format(at(e.start))}</time><div><button class="schedule-link" data-action="event" data-id="${id}">${e.title}</button><small>${e.location}${state.joined.includes(id) ? ', you’re going' : ''}</small></div></li>`; };
  return `<aside class="rail" aria-label="Today and community">
    <section><div class="rail-head"><h2>Today</h2><span>${fmt.short.format(TODAY)}</span></div>
      <ul class="schedule"><li><time>6:00 PM</time><div><strong>Hall hangout</strong><small>Hall lounge</small></div></li>${todayEvent('basketball')}${todayEvent('games')}</ul>
      <button class="text-link" data-action="nav" data-page="calendar">Open calendar</button></section>
    <section class="poll"><h2>Next trip vote</h2><p>Help Residence Life pick what to plan next.</p>
      <div class="poll-options">${options.map(([id, label, count]) => { const c = count + (state.poll === id ? 1 : 0); return `<button class="poll-choice ${state.poll === id ? 'active' : ''}" data-action="vote" data-id="${id}" aria-pressed="${state.poll === id}" data-bar="poll-${id}" style="--share:${(c / total).toFixed(4)}"><span class="radio-dot" aria-hidden="true"></span><span>${label}</span><span class="poll-count count" data-count="poll-${id}">${c}</span></button>`; }).join('')}</div>
      <p class="poll-caption"><span class="count" data-count="poll-total">${total}</span> votes so far</p></section>
    <section class="package"><span class="tile-icon signal">${icon('box')}</span><div><h3>Package waiting</h3><p>Sample notice for locker B-12.</p><button class="text-link" data-action="locker">Preview pickup</button></div></section>
  </aside>`;
}
function feed() {
  const likes = 24 + (state.liked ? 1 : 0);
  return `<article class="post">${avatar('RL', 'ink')}<div class="post-copy"><div class="post-head"><strong>Residence Life</strong><span>2 hours ago</span></div>
    <p>Some of the best parts of IMSA happen outside class. Tell us what you want to do this month and we’ll plan around it.</p>
    <div class="post-actions"><button class="post-action ${state.liked ? 'active' : ''}" data-action="like" aria-pressed="${state.liked}" aria-label="Like, ${likes} likes">${icon('heart')}<span class="count" data-count="like">${likes}</span></button><button class="post-action" data-action="feedback">${icon('message')}Share an idea</button></div></div></article>`;
}
function home() {
  return `${heading(`Hey, ${firstName()}.`, `${fmt.long.format(TODAY)}. 3 things on today and 1 trip that needs votes.`)}
  <div class="home-grid"><div class="home-primary">${hero()}
    ${section('This week', filter === 'For you' ? `Sorted by your interests: ${interestList()}.` : 'Filtered events.', 'See all events', 'nav', 'data-page="discover"')}
    ${filterRow(true)}<div class="event-grid stagger">${filteredEvents(true).map(eventCard).join('')}</div>
    ${section('From Residence Life')}${feed()}</div>${rail()}</div>`;
}
function discover() {
  const rows = filteredEvents();
  return `${heading('Events & trips', `${events.length - 1} events this week and 1 proposed trip.`)}${filterRow()}
    ${filter === 'For you' ? `<p class="filter-note">Sorted by your interests: ${interestList()}.</p>` : ''}
    <div class="event-grid stagger">${rows.map(eventCard).join('')}</div>`;
}
function clubsPage() {
  const sorted = [...clubs].sort((a, b) => Number(state.interests.includes(b.category)) - Number(state.interests.includes(a.category)));
  return `${heading('Clubs', `${clubs.length} sample clubs. Ones that match your interests come first.`)}
  <div class="clubs-grid stagger">${sorted.map(c => { const joined = state.clubs.includes(c.id); return `<article class="panel club-card">
    <div class="club-top"><span class="club-mark stock-${c.stock}" aria-hidden="true">${c.initials}</span><span class="badge">${c.category}</span></div>
    <h3>${c.name}</h3><p>${c.desc}</p><p class="club-meet">${icon('clock', 'small')}${c.meet}</p>
    <div class="club-foot"><small><span class="count" data-count="club-${c.id}">${c.count + (joined ? 1 : 0)}</span> members</small>${btn(joined ? `${icon('check')} Joined` : 'Join club', 'club', joined ? 'small success' : 'small soft', `data-id="${c.id}" aria-pressed="${joined}"`)}</div></article>`; }).join('')}</div>`;
}
function profile() {
  const matches = clubs.filter(c => state.interests.includes(c.category)).slice(0, 3);
  return `${heading('Profile', 'Your interests decide which events and clubs show up first.')}
  <section class="panel profile-head">${avatar(initials(), 'large')}<div class="profile-id"><h2>${escape(state.name)}</h2><p>IMSA student, Class of 2029</p><p class="bio">${escape(state.bio)}</p></div>${btn(`${icon('user')} Edit profile`, 'edit-profile', 'small')}</section>
  <div class="profile-layout">
    <section class="panel"><h2>Interests</h2><p class="panel-sub">Pick a few. Events and clubs re-sort as you go.</p>
      <div class="interest-options">${interests.map(name => { const on = state.interests.includes(name); return `<button class="chip interest-chip ${on ? 'active' : ''}" data-action="interest" data-id="${name}" aria-pressed="${on}">${icon(on ? 'check' : 'plus')}${name}</button>`; }).join('')}</div>
      <div class="notice">${icon('shield')}<p>Residence Life sees interest totals, not names. Messages and package notices never appear on public screens.</p></div></section>
    <section class="panel"><h2>Clubs that match</h2><p class="panel-sub">Based on your interests.</p>
      ${matches.length ? `<ul class="match-list">${matches.map(c => `<li><span class="club-mark small stock-${c.stock}" aria-hidden="true">${c.initials}</span><div><strong>${c.name}</strong><small>${c.category}</small></div><button class="icon-button" data-action="nav" data-page="clubs" aria-label="Explore ${c.name}">${icon('arrow')}</button></li>`).join('')}</ul>` : '<p class="panel-sub" style="margin:16px 0">Pick an interest to see matching clubs.</p>'}
      ${btn('See all clubs', 'nav', 'soft wide', 'data-page="clubs"')}</section>
  </div>`;
}
function calendar() {
  const joined = events.filter(e => state.joined.includes(e.id)).sort((a, b) => at(a.start) - at(b.start));
  const row = (date, title, meta, side) => `<article class="calendar-row">${dateTile(date)}<div class="calendar-info"><h3>${title}</h3><p>${meta}</p></div>${side}</article>`;
  return `${heading('Calendar', 'Events you joined and trips you’re watching.')}
  <div class="calendar-list stagger">${row(TODAY, 'Hall hangout', 'Today, 6:00 PM, Hall lounge', '<span class="badge blue">Your hall</span>')}
    ${joined.map(e => row(at(e.start), e.title, `${when(e)}, ${e.location}`, btn('View details', 'event', 'small', `data-id="${e.id}"`))).join('')}
    ${state.trip ? row(at(events[0].start), 'Chicago museum day', 'You’re interested. Date and details are not final.', '<span class="badge signal">Interest only</span>') : ''}</div>
  ${joined.length ? '' : `<div class="empty">${icon('calendar')}<h3>No events joined yet</h3><p>Events you join show up here.</p>${btn('Browse events', 'nav', 'primary', 'data-page="discover"')}</div>`}`;
}
function saved() {
  const items = events.filter(e => state.saved.includes(e.id));
  return `${heading('Saved', 'Events you bookmarked.')}${items.length ? `<div class="event-grid stagger">${items.map(eventCard).join('')}</div>` : `<div class="empty">${icon('bookmark')}<h3>Nothing saved yet</h3><p>Tap the bookmark on any event to keep it here.</p>${btn('Browse events', 'nav', 'primary', 'data-page="discover"')}</div>`}`;
}
function messages() {
  const c = channels[channel];
  return `${heading('Messages', 'Club and hall chats. All conversations are samples.')}
  <div class="message-layout"><aside class="channel-list" aria-label="Conversations"><h2>Chats</h2>${Object.entries(channels).map(([id, v]) => `<button class="channel ${channel === id ? 'active' : ''}" data-action="channel" data-id="${id}" ${channel === id ? 'aria-current="true"' : ''}>${avatar(v.initials)}<span><strong>${v.title}</strong><small>${channelBlurb[id]}</small></span></button>`).join('')}</aside>
    <section class="conversation" aria-labelledby="conversation-title"><div class="conversation-heading"><h2 id="conversation-title">${c.title}</h2><small>${c.sub}</small></div>
      <div class="message-log" id="message-log" aria-label="Conversation messages">${c.messages.map(([i, name, msg]) => `<div class="message">${avatar(i, 'mint')}<div class="bubble"><strong>${name}</strong><p>${escape(msg)}</p></div></div>`).join('')}${(state.messages[channel] || []).map(msg => `<div class="message mine">${avatar(initials())}<div class="bubble"><strong>You</strong><p>${escape(msg)}</p></div></div>`).join('')}</div>
      <form class="message-compose" id="message-form"><label class="sr-only" for="message-input">Message</label><input id="message-input" name="message" placeholder="Write a message…" maxlength="1000" required autocomplete="off"><button class="btn primary" type="submit" aria-label="Send demo message">${icon('send')}</button></form>
      <p class="message-note">Demo chat. Messages stay in this browser and are not sent to anyone.</p></section></div>`;
}

/* Residence Life pages */
function staff() {
  const n = tripCount();
  const bars = [['Chicago museum day', n, true], ['Outdoor trip', 24], ['Local food tour', 18]];
  return `${heading('Residence Life overview', 'Sample data for one hall of 96 students.', `<span class="badge blue">${icon('chart', 'small')} Sample data</span>`)}
  <section class="stats" aria-label="Key numbers">
    <div class="stat"><span>Students in the pilot hall</span><strong>96</strong><small>Sample group</small></div>
    <div class="stat signal"><span>Interested in Chicago</span><span class="roll-mask"><strong data-testid="staff-trip-count">${n}</strong></span><small>${state.trip ? 'Includes your demo response' : 'Interest, not registrations'}</small></div>
    <div class="stat"><span>Poll votes</span><strong>${pollTotal()}</strong><small>${state.poll ? 'Includes your demo vote' : 'Next trip vote'}</small></div>
  </section>
  <div class="staff-layout">
    <section class="panel"><div class="panel-head"><h2>Trip interest</h2><span class="badge">Sample counts</span></div><p class="panel-sub">Students who tapped “I’m interested.”</p>
      <div class="bar-chart" role="img" aria-label="Trip interest: Chicago museum day ${n}, outdoor trip 24, local food tour 18.">${bars.map(([name, num, signal]) => `<div class="bar-row"><div class="bar-label"><span>${name}</span><strong>${num}</strong></div><div class="bar-track"><div class="bar-fill ${signal ? 'signal' : ''}" data-bar="staff-${signal ? 'museum' : name}" style="--v:${(num / 45).toFixed(4)}"></div></div></div>`).join('')}</div>
      <p class="chart-note">Interest shows demand. Staff confirm capacity, supervision, transport, cost, and permissions before registration opens.</p>
      <div class="insight">${icon('sparkles')}<p><strong>${state.trip ? 'Your student response is in this count.' : 'Chicago museum day leads.'}</strong> ${state.trip ? 'The interest you shared in the student view moved this number from 36 to 37.' : 'Open trip planning to turn the proposal into a draft.'}</p></div>
      ${btn('Open trip planning', 'nav', 'primary', 'data-page="planning"')}</section>
    <section class="panel"><h2>Proposed pilot</h2><p class="panel-sub">A starting point for discussion.</p>
      <ul class="scope-list">${[['One residence hall', 'Small enough to listen and adjust.'], ['Four features', 'Profiles, clubs, events, and trip interest.'], ['A feedback loop', 'Students and RCs shape what comes next.'], ['Integrations later', 'Confirm REACH and locker access first.']].map(([t, s]) => `<li><strong>${t}</strong><p>${s}</p></li>`).join('')}</ul>
      ${btn('See planned connections', 'nav', 'ghost', 'data-page="connections"')}</section>
  </div>
  ${section('Activity signals', 'What students are responding to this week.')}
  <section class="panel table-panel"><div class="table-wrap"><table><thead><tr><th scope="col">Activity</th><th scope="col">Student response</th><th scope="col">Next step</th></tr></thead><tbody>
    <tr><td><strong>Chicago museum day</strong></td><td>${n} interested</td><td><span class="badge ${state.planned ? 'good' : 'signal'}">${state.planned ? 'Draft prepared' : 'Review proposal'}</span></td></tr>
    <tr><td><strong>Open gym</strong></td><td>${eventCount(events[1])} going</td><td><span class="badge good">On the calendar</span></td></tr>
    <tr><td><strong>Makers open studio</strong></td><td>${eventCount(events[2])} going</td><td><span class="badge blue">Student led</span></td></tr>
  </tbody></table></div></section>`;
}
function planning() {
  return `${heading('Trip planning', 'Turn student interest into a trip proposal.')}
  <div class="staff-layout">
    <section class="panel"><div class="panel-head"><span class="badge blue">Top student interest</span><span class="badge ${state.planned ? 'good' : 'signal'}">${state.planned ? 'Draft prepared' : 'Proposed'}</span></div>
      <h2 class="plan-title">Chicago museum day</h2><p class="panel-sub">Check what students want before committing to details.</p>
      <div class="plan-figures"><div><span>Interested students</span><strong>${tripCount()}</strong></div><div><span>Proposed date</span><strong>${fmt.short.format(at(events[0].start))}</strong><small>Needs approval</small></div></div>
      <div class="notice signal">${icon('info')}<p>Interest is not a registration, a permission request, or approval to leave campus.</p></div>
      ${btn(state.planned ? `${icon('check')} View planning draft` : 'Create planning draft', 'plan', 'primary')}</section>
    <section class="panel"><h2>Before registration opens</h2>
      <ol class="steps">${[['Destination and timing', 'Agree on the museum, schedule, and date.'], ['Capacity and supervision', 'Confirm seats, staff coverage, and accessibility.'], ['Cost and transport', 'Set the budget and book transport.'], ['Permissions and registration', 'Use the school’s approved process.']].map(([a, b]) => `<li><strong>${a}</strong><p>${b}</p></li>`).join('')}</ol></section>
  </div>`;
}
function connections() {
  const flow = (a, b) => `<div class="flow"><div><strong>${a[0]}</strong><span>${a[1]}</span></div>${icon('arrow')}<div><strong>${b[0]}</strong><span>${b[1]}</span></div></div>`;
  return `${heading('Connections', 'How REACH and package lockers could connect later. Neither is connected in this demo.', '<span class="badge signal">Not connected</span>')}
  <div class="integration-grid">
    <section class="panel integration-card"><span class="tile-icon">${icon('shield')}</span><span class="badge signal">Planned connection</span><h2>REACH</h2>
      <p>Send students from a confirmed trip into the school’s approved leave process, without retyping details.</p>
      ${flow(['IMSA Connect', 'Student finds a trip'], ['REACH', 'Approved school process'])}
      <ul><li>Confirm available APIs and school access.</li><li>Agree on identity, roles, and data permissions.</li><li>Keep registration separate from trip interest.</li></ul>
      ${btn('Preview the handoff', 'reach', 'soft')}</section>
    <section class="panel integration-card"><span class="tile-icon signal">${icon('box')}</span><span class="badge signal">Depends on hardware</span><h2>Campus lockers</h2>
      <p>A private package notice and a verified pickup, built around whichever locker provider the school picks.</p>
      ${flow(['Package arrives', 'Private notification'], ['Secure pickup', 'Provider verifies identity'])}
      <ul><li>Choose hardware and confirm provider support.</li><li>Require identity verification for pickup.</li><li>Keep package details off public screens.</li></ul>
      ${btn('Try the pickup concept', 'locker', 'soft')}</section>
  </div>
  <div class="notice">${icon('info')}<p>This prototype has no live REACH, locker, identity, or school-system connection. No information leaves this browser.</p></div>`;
}

/* Campus screen */
function kiosk() {
  const e = events[0];
  return `<main id="main" class="kiosk-app" tabindex="-1">
    <header class="kiosk-top">${brand()}<div class="kiosk-actions"><p class="kiosk-meta">${fmt.long.format(TODAY)}</p>${btn(`Exit screen ${icon('logout')}`, 'exit-kiosk', 'small on-dark')}</div></header>
    <div class="kiosk-heading"><h1>This week on campus</h1><p>Public events only. Open IMSA Connect on your phone to join or save.</p></div>
    <div class="kiosk-content">
      <section class="kiosk-feature" aria-labelledby="kiosk-feature-title">${chicagoImg()}<span class="hero-stamp" aria-hidden="true">${fmt.short.format(at(e.start))}</span>
        <div class="kiosk-feature-copy"><p class="hero-kicker">Proposed trip</p><h2 id="kiosk-feature-title">Chicago museum day</h2><p>${eventCount(e)} students interested so far.</p>${btn('Explore the trip', 'event', 'light', 'data-id="museum"')}</div></section>
      <div class="kiosk-events stagger">${[events[1], events[3], events[2]].map(v => `<button class="kiosk-event" data-action="event" data-id="${v.id}">${dateTile(at(v.start))}<span class="kiosk-event-copy"><strong>${v.title}</strong><span>${isToday(at(v.start)) ? 'Today' : fmt.short.format(at(v.start))}, ${timeRange(v)}, ${v.location}</span></span>${icon('chevron')}</button>`).join('')}
        ${btn('Browse all events', 'kiosk-browse', 'light wide')}</div>
    </div>
    <footer class="kiosk-foot"><span>Shows public events only. No profiles, messages, or package notices.</span><span>Concept demo with sample events</span></footer>
  </main>`;
}

/* Guided tour */
const tourSteps = [
  { mode: 'student', page: 'home', title: 'Home puts campus life in one place', copy: 'Say: “IMSA Connect puts events, clubs, and Residence Life updates in one place.”' },
  { mode: 'student', page: 'profile', title: 'Interests sort what students see', copy: 'Tap Photography. Say: “A few interests decide which clubs and events show up first.”' },
  { mode: 'student', page: 'discover', title: 'Students show interest before staff plan', copy: 'Tap “I’m interested” on Chicago museum day. The count goes from 36 to 37.' },
  { mode: 'staff', page: 'staff', title: 'Residence Life sees the same number', copy: 'Point to the Chicago count. Say: “Staff can plan around what students actually want.”' },
  { mode: 'kiosk', page: 'kiosk', title: 'Hallway screens show public events only', copy: 'Open an event. Say: “Campus screens show what’s happening and nothing personal.”' },
  { mode: 'student', page: 'connections', title: 'Start with one hall', copy: 'Say: “Pilot this in one hall. Connect REACH and lockers once the providers confirm access.”' }
];
function tourBar() {
  if (tour < 0) return '';
  const t = tourSteps[tour];
  return `<aside class="tour-bar" aria-label="Presentation guide">
    <div class="tour-progress" aria-hidden="true">${tourSteps.map((_, i) => `<i class="${i <= tour ? 'active' : ''}"></i>`).join('')}</div>
    <div class="tour-main"><p class="tour-step">Step ${tour + 1} of ${tourSteps.length}</p><strong>${t.title}</strong><p class="tour-copy">${t.copy}</p></div>
    <div class="tour-controls">${tour > 0 ? btn('Back', 'tour-back', 'small on-dark') : ''}${btn(tour === tourSteps.length - 1 ? 'Finish tour' : 'Next', 'tour-next', 'small signal')}<button class="icon-button" data-action="tour-close" aria-label="Close presentation guide">${icon('x')}</button></div>
  </aside>`;
}

/* Motion (rules from the saved UI animation reels). CSS handles press, dialogs, toasts, and keyframes;
   these helpers handle what needs before/after measurements. Everything is skipped under reduced motion. */
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const EASE_IN = 'cubic-bezier(.55,0,1,.45)', EASE_IN_OUT = 'cubic-bezier(.65,0,.35,1)';
const SPRING = 'linear(0, .062, .191, .337, .475, .594, .692, .769, .829, .874, .908, .934, .952, .966, .976, .983, .988, .991, .994, .996, 1)';
const PILLS = ['.sidebar .nav-item.active', '.mobile-nav button.active', '.channel.active'];
const barMemory = new Map([['staff-museum', 36 / 45]]);
let enterNext = false, fx = null, lastTrigger = null, prevTour = -1, lastStaffCount = 36;
const snapshotPills = () => ({ mode, rects: PILLS.map(sel => document.querySelector(sel)?.getBoundingClientRect() || null) });
function slidePills(before) {
  if (reduce.matches || before.mode !== mode) return;
  PILLS.forEach((sel, i) => {
    const el = document.querySelector(sel), old = before.rects[i];
    if (!el || !old) return;
    const r = el.getBoundingClientRect(), dx = old.left - r.left, dy = old.top - r.top;
    if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return;
    el.animate([{ transform: `translate(${dx}px,${dy}px) scale(${old.width / r.width},${old.height / r.height})`, transformOrigin: '0 0' }, { transform: 'none', transformOrigin: '0 0' }], { duration: 260, easing: EASE_IN_OUT, pseudoElement: '::before' });
  });
}
function animateBars() {
  document.querySelectorAll('[data-bar]').forEach(el => {
    const key = el.dataset.bar, v = parseFloat(el.style.getPropertyValue('--v') || el.style.getPropertyValue('--share'));
    const old = barMemory.get(key);
    barMemory.set(key, v);
    if (old === undefined || Math.abs(old - v) < 1e-4 || reduce.matches) return;
    const poll = el.classList.contains('poll-choice');
    el.animate([{ transform: `scaleX(${old})` }, { transform: `scaleX(${v})` }], poll ? { duration: 260, easing: EASE_IN_OUT, pseudoElement: '::before' } : { duration: 560, delay: 200, easing: SPRING, fill: 'backwards' });
  });
}
function rollStaffCount() {
  const el = document.querySelector('[data-testid="staff-trip-count"]');
  if (!el) return;
  const n = tripCount(), from = lastStaffCount;
  lastStaffCount = n;
  if (from === n || reduce.matches) return;
  const dir = n > from ? 1 : -1, ghost = el.cloneNode(false);
  ghost.removeAttribute('data-testid'); ghost.className = 'roll-ghost'; ghost.setAttribute('aria-hidden', 'true'); ghost.textContent = from;
  el.parentElement.append(ghost);
  const timing = { duration: 560, delay: 200, easing: SPRING, fill: 'both' };
  el.animate([{ transform: `translateY(${dir * 100}%)` }, { transform: 'none' }], timing);
  ghost.animate([{ transform: 'none' }, { transform: `translateY(${-dir * 100}%)` }], timing).finished.then(() => ghost.remove(), () => ghost.remove());
}
function animateTour() {
  const bar = $('.tour-bar');
  if (bar && !reduce.matches) {
    if (prevTour < 0) bar.classList.add('arriving');
    else if (prevTour !== tour) {
      bar.querySelector('.tour-main').classList.add('stepping');
      if (tour > prevTour) bar.querySelectorAll('.tour-progress i')[tour]?.classList.add('filling');
    }
  }
  prevTour = tour;
}
function leaveTour(then) {
  const bar = $('.tour-bar');
  if (!bar || reduce.matches) return then();
  bar.classList.remove('arriving');
  bar.animate([{ opacity: 1, transform: 'translate(-50%,0)' }, { opacity: 0, transform: 'translate(-50%,24px)' }], { duration: 175, easing: EASE_IN, fill: 'forwards' }).finished.then(then, then);
}
function flashClass(el, cls) { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); setTimeout(() => el.classList.remove(cls), 600); }
function playFx() {
  const f = fx; fx = null;
  if (!f || reduce.matches) return;
  for (const key of f.pulse || []) document.querySelectorAll(`[data-count="${key}"]`).forEach(el => flashClass(el, 'pulse'));
  if (f.toggle) document.querySelectorAll(`[data-action="${f.toggle.action}"]${f.toggle.id ? `[data-id="${f.toggle.id}"]` : ''}`).forEach(el => { flashClass(el, 'swapped'); if (f.toggle.ring) flashClass(el, 'ring'); });
}
function originFromTrigger(d) {
  if (!lastTrigger || !document.contains(lastTrigger) || d.contains(lastTrigger)) { d.style.transformOrigin = ''; return; }
  const t = lastTrigger.getBoundingClientRect(), r = d.getBoundingClientRect();
  d.style.transformOrigin = `${Math.round(t.left + t.width / 2 - r.left)}px ${Math.round(t.top + t.height / 2 - r.top)}px`;
}

/* Render */
const pages = { home, discover, clubs: clubsPage, profile, calendar, saved, messages, staff, planning, connections };
function render() {
  const focused = document.activeElement?.dataset?.action ? document.activeElement.dataset : null;
  const dialogOpen = $('#dialog').open, pills = snapshotPills();
  $('#app').innerHTML = (mode === 'kiosk' ? kiosk() : `<div class="app">${sidebar()}<div class="workspace">${topbar()}<main id="main" class="main" tabindex="-1">${(pages[page] || home)()}${footer()}</main></div></div>`) + tourBar();
  document.body.classList.toggle('touring', tour >= 0);
  document.body.classList.toggle('kiosk-mode', mode === 'kiosk');
  if (enterNext && !reduce.matches) { const main = $('#main'); main?.classList.add('entering'); main?.querySelectorAll('.stagger').forEach(g => [...g.children].forEach((c, i) => c.style.setProperty('--i', Math.min(i, 8)))); }
  enterNext = false;
  slidePills(pills); animateBars(); animateTour();
  if (page === 'staff') rollStaffCount();
  if (focused && !dialogOpen) {
    const match = [...document.querySelectorAll('#app [data-action]')].find(el => el.dataset.action === focused.action && el.dataset.id === focused.id && el.dataset.filter === focused.filter && el.dataset.page === focused.page);
    match?.focus({ preventScroll: true });
  }
  const pageName = mode === 'kiosk' ? 'Campus screen' : [...nav, ...personalNav, ...staffNav].find(([id]) => id === page)?.[2] || 'Home';
  document.title = `${pageName} | IMSA Connect`;
  writeHash();
}
function navigate(target) {
  if (staffPages.includes(target) && target !== 'connections') mode = 'staff';
  else if (target !== 'connections') mode = 'student';
  page = target; filter = 'For you'; enterNext = true;
  render();
  window.scrollTo({ top: 0, behavior: 'instant' });
  $('#main')?.focus({ preventScroll: true });
}
function toast(message) {
  const el = $('#toast'), dialog = $('#dialog');
  (dialog.open ? dialog : document.body).append(el);
  el.textContent = message;
  el.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('visible'), 3200);
}

/* Dialogs */
function showDialog(title, body) {
  const d = $('#dialog'), t = $('#toast');
  if (d.contains(t)) document.body.append(t);
  d.innerHTML =`<div class="dialog-header"><h2 id="dialog-title">${title}</h2><button class="icon-button" data-action="close" aria-label="Close dialog">${icon('x')}</button></div><div class="dialog-body">${body}</div>`;
  d.setAttribute('aria-labelledby', 'dialog-title');
  if (!d.open) { d.showModal(); originFromTrigger(d); }
}
function closeDialog() { const d = $('#dialog'); if (d.open) d.close(); modalEvent = null; }
function showEvent(id) {
  const e = events.find(x => x.id === id);
  if (!e) return;
  modalEvent = id;
  const trip = e.type === 'interest', isSaved = state.saved.includes(id);
  const actions = mode === 'kiosk'
    ? `<div class="notice">${icon('shield')}<p>This is a public screen. Personal actions belong on your own device, so there is no sign-in here.</p></div><div class="dialog-actions"><small>Public event information</small>${btn('Back to campus screen', 'close', 'primary')}</div>`
    : `<div class="dialog-actions"><small><span class="count" data-count="ev-${e.id}">${eventCount(e)}</span> students ${trip ? 'interested' : 'going'}</small><div class="flex">${btn(`${icon('bookmark')} ${isSaved ? 'Saved' : 'Save'}`, 'save', '', `data-id="${id}" aria-pressed="${isSaved}"`)}${responseButton(e, '')}</div></div>`;
  showDialog(e.title, `<div class="dialog-poster" aria-hidden="true">${poster(e)}</div>
    <p class="dialog-tags"><span class="badge blue">${e.category}</span><span class="badge">${e.host}</span></p>
    <p>${e.desc}</p>
    <div class="detail-facts"><div class="detail-fact">${icon('calendar')}<div><small>${trip ? 'Proposed date' : 'When'}</small><strong>${fmt.short.format(at(e.start))}, ${timeRange(e)}</strong></div></div><div class="detail-fact">${icon('pin')}<div><small>Where</small><strong>${e.location}</strong></div></div></div>
    <p>${e.details}</p>
    ${trip ? `<div class="notice signal">${icon('info')}<p>“I’m interested” helps staff plan. It does not register you or approve off-campus travel.</p></div>` : ''}${actions}`);
}
function searchResults(query = '') {
  const q = query.toLowerCase();
  const eventRows = events.filter(e => `${e.title} ${e.category} ${e.location} ${e.host}`.toLowerCase().includes(q)).map(e => `<button class="search-result" data-action="event" data-id="${e.id}">${icon(e.type === 'interest' ? 'compass' : 'calendar')}<span><strong>${e.title}</strong><small>${e.category}, ${e.location}</small></span></button>`);
  const clubRows = clubs.filter(c => `${c.name} ${c.category}`.toLowerCase().includes(q)).map(c => `<button class="search-result" data-action="search-club">${icon('users')}<span><strong>${c.name}</strong><small>Club, ${c.category}</small></span></button>`);
  return [...eventRows, ...clubRows].join('') || '<p class="search-status">No matches. Try “Chicago”, “music”, or “gym”.</p>';
}
function showLocker(done = false) {
  showDialog(done ? 'Pickup complete' : 'Package pickup', `<span class="badge signal">Locker preview</span>
    <div class="locker-visual" aria-hidden="true">${Array.from({ length: 9 }, (_, i) => `<div class="locker-door ${i === 4 ? 'selected' : ''}">${i === 4 ? (done ? icon('check') : 'B-12') : ''}</div>`).join('')}</div>
    <p>${done ? 'In a real version, the locker provider verifies identity before the door opens. No real locker opened here.' : 'A sample package is waiting in locker B-12 at the package area. A real version would verify your identity through the locker provider before releasing it.'}</p>
    <div class="notice">${icon('info')}<p>Sample package and locker. No provider connection, pickup code, or hardware action.</p></div>
    <div class="dialog-actions"><small>${done ? 'Demo complete' : 'Possible future service'}</small>${btn(done ? 'Done' : 'Simulate pickup', done ? 'close' : 'locker-pickup', 'primary')}</div>`);
}
function showReach() {
  showDialog('REACH handoff', `<span class="badge signal">Planned connection</span>
    <div class="flow" style="margin-top:16px"><div><strong>Discover</strong><span>Student finds a trip</span></div>${icon('arrow')}<div><strong>Review</strong><span>Residence Life confirms</span></div>${icon('arrow')}<div><strong>Register</strong><span>School’s approved process</span></div></div>
    <p>Once a trip is confirmed, Connect could send students to the school’s approved registration and leave process. The handoff depends on school policy and what REACH supports.</p>
    <div class="notice">${icon('shield')}<p>This preview does not submit a leave request or create a registration. REACH access and permissions still need confirmation.</p></div>${btn('Close', 'close', 'primary wide')}`);
}
function showGuide() {
  showDialog('Ask Connect', `<span class="badge blue">Scripted demo</span><p>Pick a sample question. The answers are prewritten.</p>
    <div class="guide-options">${[['weekend', 'What’s on this weekend?'], ['clubs', 'How do I find a club?'], ['package', 'Where’s my package?']].map(([id, q]) => btn(q, 'guide-answer', 'small', `data-id="${id}"`)).join('')}</div>
    <div id="guide-answer" class="guide-answer" aria-live="polite"><p>The answer shows here.</p></div>
    <div class="notice">${icon('info')}<p>No live AI service or school system is connected.</p></div>`);
}
function planDialog() {
  showDialog(state.planned ? 'Planning draft' : 'Create a planning draft', `<span class="badge blue">Internal planning, demo only</span>
    <p>${tripCount()} students are interested. Answer the key questions before registration opens.</p>
    <form id="plan-form"><div class="field"><label for="plan-destination">Proposed experience</label><input id="plan-destination" name="destination" value="${escape(state.planDestination || 'Chicago museum day')}" required maxlength="100" autocomplete="off"></div>
    <div class="field"><label for="plan-notes">Planning notes</label><textarea id="plan-notes" name="notes" maxlength="1000" placeholder="Destination, transport, capacity, supervision…">${escape(state.planNotes || 'Confirm museum and transport options. Review budget, accessibility, staffing, and permission requirements.')}</textarea></div>
    <div class="notice">${icon('info')}<p>Saving keeps this draft in the demo. It does not publish a trip, reserve transport, or notify students.</p></div>
    <button class="btn primary wide" type="submit">${icon('check')} Save planning draft</button></form>`);
}
const guideAnswers = {
  weekend: 'Open gym tonight at 7 PM, Makers open studio Saturday at 2 PM, and a campus photo walk Sunday at 3:30 PM. Open Events & trips to join one.',
  clubs: 'Add interests on your Profile, then open Clubs. Clubs that match your interests show first.',
  package: 'Your sample package is in locker B-12 at the package area. Open Connections to try the pickup preview.'
};

/* Events */
function mutate() { persist(); render(); if (modalEvent) showEvent(modalEvent); }
function jumpTour() {
  const s = tourSteps[tour];
  mode = s.mode; page = s.page; filter = tour === 2 ? 'Trips' : 'For you'; enterNext = true;
  closeDialog(); render(); window.scrollTo({ top: 0, behavior: 'instant' });
}
document.addEventListener('change', e => {
  if (e.target.id !== 'view-select') return;
  mode = e.target.value; page = mode === 'student' ? 'home' : mode === 'staff' ? 'staff' : 'kiosk'; filter = 'For you'; tour = -1; enterNext = true;
  render(); window.scrollTo({ top: 0, behavior: 'instant' });
});
document.addEventListener('input', e => { if (e.target.id === 'campus-search') $('#search-results').innerHTML = searchResults(e.target.value); });
document.addEventListener('click', e => {
  const el = e.target.closest('[data-action]');
  if (!el) return;
  const action = el.dataset.action, id = el.dataset.id;
  lastTrigger = el;
  const toggle = (list, value) => list.includes(value) ? list.filter(x => x !== value) : [...list, value];
  switch (action) {
    case 'nav': closeDialog(); navigate(el.dataset.page); break;
    case 'event': showEvent(id); break;
    case 'close': closeDialog(); break;
    case 'save': { const was = state.saved.includes(id); state.saved = toggle(state.saved, id); fx = { pulse: ['saved'], toggle: { action, id } }; mutate(); toast(was ? 'Removed from saved.' : 'Saved.'); break; }
    case 'join': { const was = state.joined.includes(id); state.joined = toggle(state.joined, id); fx = { pulse: [`ev-${id}`], toggle: { action, id, ring: !was } }; mutate(); toast(was ? 'Left the event.' : 'Joined. It’s on your calendar.'); break; }
    case 'trip': state.trip = !state.trip; fx = { pulse: ['ev-museum'], toggle: { action, id, ring: state.trip } }; mutate(); toast(state.trip ? `Interest shared. Residence Life now sees ${tripCount()}.` : 'Interest removed.'); break;
    case 'filter': filter = el.dataset.filter; enterNext = true; render(); break;
    case 'vote': { const prev = state.poll; state.poll = state.poll === id ? null : id; fx = { pulse: [`poll-${id}`, prev && prev !== id ? `poll-${prev}` : '', 'poll-total'] }; } persist(); render(); toast(state.poll ? 'Vote counted.' : 'Vote removed.'); break;
    case 'interest': state.interests = toggle(state.interests, id); fx = { toggle: { action, id } }; persist(); render(); toast('Interests updated.'); break;
    case 'club': { const was = state.clubs.includes(id); state.clubs = toggle(state.clubs, id); fx = { pulse: [`club-${id}`], toggle: { action, id, ring: !was } }; persist(); render(); toast(was ? 'Left the club.' : 'Joined the club.'); break; }
    case 'like': state.liked = !state.liked; fx = { pulse: ['like'], toggle: { action } }; persist(); render(); break;
    case 'channel': channel = id; render(); break;
    case 'search':
      showDialog('Search', `<label class="sr-only" for="campus-search">Search events and clubs</label><input class="search-input" id="campus-search" type="search" placeholder="Try Chicago, music, or gym…" autocomplete="off" spellcheck="false"><div id="search-results" class="search-results">${searchResults()}</div>`);
      $('#campus-search').focus(); break;
    case 'search-club': closeDialog(); navigate('clubs'); break;
    case 'locker': showLocker(); break;
    case 'locker-pickup': showLocker(true); break;
    case 'reach': showReach(); break;
    case 'guide': showGuide(); break;
    case 'guide-answer': $('#guide-answer').innerHTML = `<p>${guideAnswers[id]}</p>`; break;
    case 'notifications':
      showDialog('Notifications', `<ul class="notice-list">
        <li><span class="tile-icon signal">${icon('compass')}</span><div><strong>Chicago trip proposal</strong><p>Residence Life wants to know who would go to a museum day on Nov 14.</p>${btn('See the trip', 'event', 'ghost', 'data-id="museum"')}</div></li>
        <li><span class="tile-icon">${icon('users')}</span><div><strong>Hall hangout at 6 PM</strong><p>Tonight in the hall lounge.</p></div></li>
        <li><span class="tile-icon signal">${icon('box')}</span><div><strong>Package waiting</strong><p>Sample notice for locker B-12.</p>${btn('Preview pickup', 'locker', 'ghost')}</div></li></ul><p class="dialog-note">Sample notifications.</p>`); break;
    case 'edit-profile':
      showDialog('Edit profile', `<form id="profile-form"><div class="field"><label for="profile-name">Display name</label><input id="profile-name" name="name" value="${escape(state.name)}" required maxlength="50" autocomplete="off"></div>
        <div class="field"><label for="profile-bio">Bio</label><textarea id="profile-bio" name="bio" maxlength="220">${escape(state.bio)}</textarea></div>
        <div class="notice">${icon('shield')}<p>Saved in this browser only. Use sample information.</p></div><button class="btn primary wide" type="submit">Save profile</button></form>`); break;
    case 'feedback':
      showDialog('Share an idea', `<p>A club, a trip, or a small fix that would make campus better.</p><form id="feedback-form"><div class="field"><label for="feedback-text">Your idea</label><textarea name="idea" id="feedback-text" required maxlength="500" placeholder="What if we…">${escape(state.idea || '')}</textarea></div>
        <div class="notice">${icon('info')}<p>Saved in this browser as a demo. Not sent to Residence Life.</p></div><button class="btn primary wide" type="submit">Save idea</button></form>`); break;
    case 'plan': planDialog(); break;
    case 'exit-kiosk': leaveTour(() => { tour = -1; mode = 'student'; navigate('home'); }); break;
    case 'kiosk-browse':
      showDialog('All public events', `<div class="search-results">${events.map(v => `<button class="search-result" data-action="event" data-id="${v.id}">${icon('calendar')}<span><strong>${v.title}</strong><small>${when(v)}, ${v.category}</small></span>${icon('chevron')}</button>`).join('')}</div>`); break;
    case 'tour': tour = 0; jumpTour(); break;
    case 'tour-next':
      if (tour < tourSteps.length - 1) { tour++; jumpTour(); }
      else leaveTour(() => { tour = -1; mode = 'student'; navigate('home'); toast('Tour finished.'); });
      break;
    case 'tour-back': tour = Math.max(0, tour - 1); jumpTour(); break;
    case 'tour-close': leaveTour(() => { tour = -1; render(); }); break;
    case 'about':
      showDialog('About this concept', `<p>A concept by Alejandro Valadez with two goals: help students find activities and people, and give Residence Life a clear view of what students want.</p>
        <p>Try the student view, the Residence Life view, and the public campus screen. Profile edits, responses, saved events, votes, drafts, and messages stay in this browser when local storage is available.</p>
        <div class="notice">${icon('info')}<p>All events, conversations, counts, and notices are samples. This is an independent concept, not an official IMSA service. School sign-in, live messaging, AI, REACH, and locker connections are not built.</p></div>
        <p class="dialog-note">Chicago photo: Unsplash. Fonts: Big Shoulders and DM Sans, SIL Open Font License.</p>${btn(`${icon('play')} Start the guided tour`, 'tour', 'primary wide')}`); break;
    case 'reset':
      showDialog('Reset the demo?', `<p>This clears interests, saved events, memberships, votes, profile edits, planning drafts, and messages.</p><div class="dialog-actions">${btn('Cancel', 'close')}${btn('Reset demo', 'confirm-reset', 'primary')}</div>`); break;
    case 'confirm-reset':
      state = defaultState(); persist(); closeDialog();
      mode = 'student'; page = 'home'; filter = 'For you'; tour = -1; channel = 'makers';
      render(); window.scrollTo({ top: 0, behavior: 'instant' }); toast('Demo reset.'); break;
  }
  playFx();
});
document.addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target, values = new FormData(f);
  if (f.id === 'message-form') {
    const msg = String(values.get('message') || '').trim();
    if (!msg) return;
    state.messages[channel].push(msg); persist(); render();
    $('#message-input').focus(); $('#message-log').scrollTop = $('#message-log').scrollHeight;
  }
  if (f.id === 'profile-form') {
    const name = String(values.get('name') || '').trim(), input = $('#profile-name');
    if (!name) { input.setCustomValidity('Enter a display name.'); input.reportValidity(); input.addEventListener('input', () => input.setCustomValidity(''), { once: true }); return; }
    state.name = name; state.bio = String(values.get('bio') || '').trim(); persist(); closeDialog(); render(); toast('Profile saved.');
  }
  if (f.id === 'feedback-form') {
    const idea = String(values.get('idea') || '').trim();
    if (!idea) return;
    state.idea = idea; persist(); closeDialog(); toast('Idea saved in this demo.');
  }
  if (f.id === 'plan-form') {
    const destination = String(values.get('destination') || '').trim();
    if (!destination) return;
    state.planned = true; state.planDestination = destination; state.planNotes = String(values.get('notes') || '').trim();
    persist(); closeDialog(); render(); toast('Draft saved. Nothing was published.');
  }
});
document.addEventListener('keydown', e => {
  if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName) && !$('#dialog').open) { e.preventDefault(); $('[data-action="search"]')?.click(); }
});
$('#dialog').addEventListener('close', () => { modalEvent = null; });
$('#dialog').addEventListener('click', e => {
  if (e.target !== $('#dialog')) return;
  const r = e.target.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) closeDialog();
});
window.addEventListener('hashchange', () => { readHash(); filter = 'For you'; enterNext = true; render(); });

readHash();
render();
})();
