(() => {
'use strict';
const E = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const store = {
  get(k, d) { try { const v = localStorage.getItem('imsac2:' + k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem('imsac2:' + k, JSON.stringify(v)); } catch {} }
};

/* Alejandro's real clubs and schedule. Messages are sample text for the demo. */
const LOOKS = [
  [1, 'Dorm corkboard'], [2, 'Mission control'], [3, 'Lab notebook'], [4, 'Chicago transit'], [5, 'Periodic table'],
  [6, 'Group chat first'], [7, 'Two-ink poster'], [8, 'Night glass'], [9, 'Riso zine'], [10, 'Varsity patches']
];
const defaultBio = {
  name: 'Alejandro Valadez', line: 'SOCC President, Class of 2029',
  ask: 'Rockets and aerospace, investing, running a small business',
  looking: 'People to help build IMSA Connect',
  fact: 'Led a model rocket team at INSA Toulouse with Airbus engineers'
};
const CLUBS = [
  { id: 'socc', name: 'Sophomore Class Club', ab: 'SC', sym: 'So', cat: 'lead', members: 48, role: "you're President", unread: 3,
    msgs: [
      { who: 'Maya', text: 'Prom fundraiser order form just passed 40 orders', time: '9:12' },
      { who: 'Jordan', text: 'Can someone cover concessions Tuesday at 4:45?' },
      { me: true, text: 'I can take Tuesday. Logging the orders in the profit sheet now.' },
      { who: 'Priya', poll: 'Next class hangout', opts: [['Movie night', 18], ['Bonfire', 11], ['Game night', 7]] },
      { me: true, text: 'Movie night is winning. Voting closes Friday at 9 pm.' }
    ] },
  { id: 'aero', name: 'AEROspace Club', ab: 'AE', sym: 'Ae', cat: 'stem', members: 36, unread: 5,
    msgs: [
      { who: 'Ana', text: 'Rocket fins are printed and drying' },
      { me: true, text: 'Nice. I can bring my OpenRocket file from Toulouse so we can compare stability.' },
      { who: 'Dev', text: 'Launch moved to Saturday if winds stay under 10 mph', time: '8:40' }
    ] },
  { id: 'ssac', name: 'Student Safety Advisory Council', ab: 'SS', sym: 'Sa', cat: 'lead', members: 14, unread: 0,
    msgs: [{ who: 'Rae', text: 'Thursday agenda is posted, add your items', time: 'Yest.' }] },
  { id: 'alma', name: 'Alma Latina', ab: 'AL', sym: 'Al', cat: 'cult', members: 52, unread: 2,
    msgs: [
      { who: 'Luis', text: 'Who is bringing a speaker for the posada?' },
      { who: 'Sofi', text: 'Posada planning: bring menu ideas', time: 'Yest.' }
    ] },
  { id: 'talent', name: 'TALENT', ab: 'TA', sym: 'Ta', cat: 'serv', members: 29, unread: 0,
    msgs: [{ who: 'Nate', text: 'Pitch practice moved to Monday', time: 'Wed' }] },
  { id: 'ise', name: 'IMSA Society of Engineers', ab: 'SE', sym: 'En', cat: 'stem', members: 41, unread: 1,
    msgs: [{ who: 'Kai', text: 'Who has the soldering kit?', time: 'Wed' }] },
  { id: 'phys', name: 'Physics Club', ab: 'PC', sym: 'Ph', cat: 'stem', members: 33, unread: 0,
    msgs: [{ who: 'Lena', text: 'Problem set 6 solutions are up', time: 'Tue' }] },
  { id: 'isp', name: 'IMSA Student Productions', ab: 'SP', sym: 'Pr', cat: 'cult', members: 27, unread: 0,
    msgs: [{ who: 'Jo', text: 'Crew call for the set build on Sunday', time: 'Tue' }] },
  { id: 'promise', name: 'PROMISE tutors', ab: 'PT', sym: 'Pt', cat: 'serv', members: 22, unread: 0,
    msgs: [{ who: 'Ms. R', text: 'Saturday: algebra review with the 9th graders', time: 'Mon' }] },
  { id: 'lead', name: 'LEAD', ab: 'LD', sym: 'Ld', cat: 'lead', members: 18, unread: 0,
    msgs: [{ who: 'Sam', text: 'Reflection due before Wednesday night', time: 'Mon' }] },
  { id: 'fec', name: 'Financial Empowerment', ab: 'FE', sym: 'Fe', cat: 'serv', members: 25, unread: 0,
    msgs: [{ who: 'Ari', text: 'Budget worksheet for next week', time: 'Mon' }] },
  { id: 'im', name: 'Intramurals', ab: 'IM', sym: 'Im', cat: 'cult', members: 80, unread: 0,
    msgs: [{ who: 'Theo', text: 'Basketball sign-ups close Sunday', time: 'Sun' }] }
];
const TODAY = [
  { t: '9:50', end: '11:35', n: 'Chemistry', ab: 'CH', where: 'Chemistry' },
  { t: '12:10', end: '1:00', n: 'Geometry', ab: 'GE', where: 'Geometry' },
  { t: '1:05', end: '1:55', n: 'French III', ab: 'FR', where: 'French' },
  { t: '2:00', end: '2:30', n: 'S&E: IMSA Connect demo', ab: 'SE', where: 'The Center', now: true },
  { t: '2:35', end: '3:25', n: 'Lit Explorations', ab: 'LI', where: 'English' }
];
const EVENTS = [
  { id: 'promise', day: 'Sat', date: 'Dec 5', ab: 'PT', club: 'PROMISE tutors', title: 'Algebra review with 9th graders', t: 'Morning' },
  { id: 'launch', day: 'Sat', date: 'Dec 5', ab: 'AE', club: 'AEROspace Club', title: 'Rocket launch, weather permitting', t: '1:00 pm' },
  { id: 'pitch', day: 'Mon', date: 'Dec 7', ab: 'TA', club: 'TALENT', title: 'Pitch practice', t: '7:00 pm' },
  { id: 'conc', day: 'Tue', date: 'Dec 8', ab: 'SC', club: 'Sophomore Class Club', title: 'Concessions shift', t: '4:45 pm', going: true },
  { id: 'socc', day: 'Wed', date: 'Dec 9', ab: 'SC', club: 'Sophomore Class Club', title: 'SOCC weekly meeting, The Center', t: '2:30 pm', going: true },
  { id: 'lead', day: 'Wed', date: 'Dec 9', ab: 'LD', club: 'LEAD', title: 'LEAD session', t: '8:30 pm', going: true },
  { id: 'ssac', day: 'Thu', date: 'Dec 10', ab: 'SS', club: 'Student Safety Advisory Council', title: 'Council meeting', t: '2:00 pm', going: true },
  { id: 'movie', day: 'Fri', date: 'Dec 11', ab: 'SC', club: 'Sophomore Class Club', title: 'Class movie night (poll winner)', t: '8:00 pm' }
];
const PAL = {
  1: { c: ['#FFF6C9', '#DFF1FF', '#FFE1E6', '#E4F7D9'], pin: ['#E2463F', '#2B6FD6', '#F2A31B', '#3AA35C'] },
  2: { c: ['#5ED3F3', '#FFB547', '#8FE388', '#FF7A90'] },
  4: { c: ['#C60C30', '#00A1DE', '#62361B', '#009B3A', '#F9461C', '#522398', '#E27EA6', '#565A5C', '#F9A800', '#007C7A', '#C60C30', '#00A1DE'] },
  5: { c: ['#FFC2B3', '#B3CCFF', '#E2C7F0', '#BDF2C8'] },
  6: { c: ['#C9D2FF', '#FFD7E3', '#FFE7A8', '#CFF3E1', '#E6DBFF', '#D6EEFF'] },
  8: { c: ['#B7A4FF', '#7FE0F0', '#FF9EB8', '#FFD58A'] },
  9: { ink: ['#FF48B0', '#0078BF', '#00A95C', '#FF6C2F'] },
  10: { c: ['#E8B547', '#F7EBD3', '#C9C3B6', '#E8B547', '#D9A441', '#F7EBD3'] }
};
const CAT = { lead: '#FFC2B3', stem: '#B3CCFF', cult: '#E2C7F0', serv: '#BDF2C8' };
const HOME_TITLE = { 1: 'Alejandro’s board', 3: 'Clubs, Dec 4', 7: 'Your<br>clubs', 8: 'Good morning, Alejandro', 9: 'CLUB<br>STUFF', 10: 'Alejandro' };
const NEXT_LABEL = { 1: 'Pinned for today', 3: 'Don’t forget', 7: 'Next, 2:00', 9: 'Today!' };

/* State */
const saved = store.get('state', {});
const state = {
  look: Number(new URLSearchParams(location.search).get('look')) || saved.look || 6,
  tab: 'clubs', club: null, editing: false,
  bio: saved.bio || { ...defaultBio },
  sent: saved.sent || {}, read: saved.read || {}, vote: saved.vote ?? null, rsvp: saved.rsvp || {}
};
const persist = () => store.set('state', { look: state.look, bio: state.bio, sent: state.sent, read: state.read, vote: state.vote, rsvp: state.rsvp });
const msgsOf = c => [...c.msgs, ...(state.sent[c.id] || [])];
const lastOf = c => { const m = msgsOf(c).filter(x => !x.poll).at(-1); return { who: m.me ? 'You' : m.who, text: m.text, time: m.time || (state.sent[c.id]?.length ? 'Now' : c.msgs.find(x => x.time)?.time || '') }; };
const unreadOf = c => state.read[c.id] ? 0 : c.unread;
const sortedClubs = () => [...CLUBS].sort((a, b) => (state.sent[b.id]?.length ? 1 : 0) - (state.sent[a.id]?.length ? 1 : 0));

/* Pieces */
function style(i) {
  const p = PAL[state.look] || {}; let s = '';
  if (p.c) s += `--c:${p.c[i % p.c.length]};--p:${p.c[i % p.c.length]};`;
  if (p.pin) s += `--pin:${p.pin[i % p.pin.length]};`;
  if (p.ink) s += `--ink2:${p.ink[i % p.ink.length]};`;
  return s;
}
function clubRow(c, i) {
  const t = state.look, last = lastOf(c), u = unreadOf(c);
  const sig = t === 2 ? `<span class="sig">${[4, 7, 10, 12].map((h, k) => `<s style="height:${h}px;opacity:${k < (u ? 4 : 2) ? 1 : .25}"></s>`).join('')}</span>` : '';
  const badge = t === 10 && u ? `<i class="badge">${u}</i>` : '';
  return `<li class="club" role="button" tabindex="0" data-club="${c.id}" style="${style(i)}" aria-label="Open ${E(c.name)} chat${u ? `, ${u} unread` : ''}"><span class="av">${c.ab}${badge}</span><div class="cl-main"><b>${E(c.name)}</b><span>${E(last.who)}: ${E(last.text)}</span></div><div class="cl-meta"><time>${last.time}</time>${sig}${u ? `<i>${u}</i>` : ''}</div></li>`;
}
const tabs = () => `<nav class="tabbar" aria-label="Sections">${[['clubs', 'Clubs'], ['events', 'Events'], ['calendar', 'Calendar'], ['me', 'Me']].map(([k, l]) => `<button class="${state.tab === k ? 'on' : ''}" data-tab="${k}" ${state.tab === k ? 'aria-current="page"' : ''}>${l}</button>`).join('')}</nav>`;
const nextBox = lbl => `<section class="today"><div><div class="lbl">${lbl}</div><div class="main">S&amp;E: IMSA Connect demo</div><div class="sub">The Center, 2:00 to 2:30</div></div></section>`;
const top = (hi, bio = state.bio.line) => `<header class="top"><div><div class="hi">${hi}</div><div class="bio">${E(bio)}</div></div></header>`;
function countdown() {
  const target = new Date(); target.setHours(14, 0, 0, 0);
  const end = new Date(); end.setHours(14, 30, 0, 0);
  const now = new Date(), mins = Math.round((target - now) / 60000);
  if (now >= target && now < end) return 'In session';
  if (mins <= 0) return 'Complete';
  return `T-${String(Math.floor(mins / 60)).padStart(2, '0')}:${String(mins % 60).padStart(2, '0')}`;
}

/* Clubs home, one layout per look */
function home() {
  const t = state.look, list = sortedClubs();
  if (t === 2) return `<div class="home">${top('Alejandro / Clubs')}<section class="today"><div class="lbl">Next: S&amp;E demo</div><div class="count" data-countdown>${countdown()}</div><div class="main">IMSA Connect demo</div><div class="sub">The Center, 2:00 to 2:30</div></section><div class="scroll"><ul class="clubs">${list.map(clubRow).join('')}</ul></div>${tabs()}</div>`;
  if (t === 4) return `<div class="home">${top('Clubs Line')}<section class="route"><div class="lbl">Your Friday</div><div class="line">${TODAY.map(s => `<span class="stop ${s.now ? 'now' : ''}" title="${E(s.n)}"><span>${s.t}</span></span>`).join('')}</div><p class="nexttxt">Next stop <b>2:00 S&amp;E meeting</b> at The Center</p></section><div class="scroll"><ul class="clubs">${list.map(clubRow).join('')}</ul></div>${tabs()}</div>`;
  if (t === 5) {
    const tiles = CLUBS.map((c, i) => { const u = unreadOf(c); return `<button class="el" data-club="${c.id}" style="--c:${CAT[c.cat]}" aria-label="Open ${E(c.name)} chat"><small><span>${i + 1}</span>${u ? `<i>${u}</i>` : ''}</small><b>${c.sym}</b><span>${E(c.name)}</span></button>`; }).join('');
    const latest = CLUBS[0], l = lastOf(latest);
    return `<div class="home"><div class="scroll"><header class="top"><div class="me-el"><small>2029</small><b>Av</b></div><div><div class="hi">Alejandro's clubs</div><div class="bio">${E(state.bio.line)}</div></div></header><section class="today"><div class="tm">2:00</div><div><div class="main">S&amp;E demo</div><div class="sub">The Center, until 2:30</div></div></section><div class="grid">${tiles}</div><div class="legend"><span><i style="background:${CAT.lead}"></i>Leadership</span><span><i style="background:${CAT.stem}"></i>STEM</span><span><i style="background:${CAT.cult}"></i>Culture and arts</span><span><i style="background:${CAT.serv}"></i>Service and business</span></div><div class="latest"><b>${E(l.who)} in ${E(latest.name)}:</b> ${E(l.text)}</div></div>${tabs()}</div>`;
  }
  if (t === 6) {
    const st = CLUBS.slice(0, 8).map((c, i) => `<button class="story" data-club="${c.id}"><div class="ring ${unreadOf(c) ? '' : 'seen'}"><span style="--c:${PAL[6].c[i % 6]}">${c.ab}</span></div>${E(c.name.split(' ')[0])}</button>`).join('');
    return `<div class="home"><header class="top"><div><div class="hi">Clubs</div><div class="bio">${E(state.bio.line)}</div></div></header><div class="stories">${st}</div><section class="today"><div><div class="lbl">Today at 2:00</div><div class="main">S&amp;E demo</div><div class="sub">The Center</div></div><button class="go" data-tab="calendar">Details</button></section><div class="scroll"><ul class="clubs">${list.map(clubRow).join('')}</ul></div>${tabs()}</div>`;
  }
  const extra = t === 7 ? '<div class="search"><span>Search clubs, people, events</span><kbd>Ctrl K</kbd></div>' : '';
  return `<div class="home">${top(HOME_TITLE[t] || 'Clubs')}${extra}${nextBox(NEXT_LABEL[t] || 'Next up')}<div class="scroll"><ul class="clubs ${t === 8 ? 'glass-list' : ''}">${list.map(clubRow).join('')}</ul></div>${tabs()}</div>`;
}

/* Chat */
function chat() {
  const t = state.look, c = CLUBS.find(x => x.id === state.club), i = CLUBS.indexOf(c);
  const sub = c.role ? `${c.members} members, ${c.role}` : `${c.members} members`;
  const back = '<button class="back" data-back aria-label="Back to clubs">‹</button>';
  const head = t === 5 ? `<header class="ch-head">${back}<div class="el" style="--c:${CAT[c.cat]}"><small><span>${i + 1}</span></small><b>${c.sym}</b></div><div><b>${E(c.name)}</b><small>${E(sub)}</small></div></header>`
    : t === 6 ? `<header class="ch-head">${back}<span class="av" style="--c:${PAL[6].c[i % 6]}">${c.ab}</span><div><b>${E(c.name)}</b><small>${E(sub)}</small></div></header>`
    : `<header class="ch-head ${t === 8 ? 'glass' : ''}">${back}<div><b>${E(c.name)}</b><small>${E(sub)}</small></div></header>`;
  const body = msgsOf(c).map((m, k) => {
    if (m.poll) {
      const opts = m.opts.map(([label, n], j) => [label, n + (state.vote === j ? 1 : 0)]);
      const tot = opts.reduce((a, b) => a + b[1], 0);
      return `<div class="msg poll"><span class="who">${E(m.who)} started a poll</span><b>${E(m.poll)}</b>${opts.map(([label, n], j) => `<button class="opt ${state.vote === j ? 'voted' : ''}" data-vote="${j}"><span>${E(label)}</span><span>${n}</span></button>${t === 2 ? `<div class="bar"><s style="width:${Math.round(n / tot * 100)}%"></s></div>` : ''}`).join('')}</div>`;
    }
    const isNew = m.fresh ? ' new' : '';
    return `<div class="msg ${m.me ? 'me' : ''}${isNew}"><span class="who">${m.me ? 'You' : E(m.who)}</span>${E(m.text)}${t === 6 && m.who === 'Maya' ? '<br><span class="react">\u{1F389} 12</span>' : ''}</div>`;
  }).join('');
  return `<div class="chat">${head}<div class="ch-body" id="chbody">${body}</div><form class="ch-input ${t === 8 ? 'glass' : ''}" data-send><input name="m" autocomplete="off" placeholder="Message ${E(c.name)}" aria-label="Message ${E(c.name)}"><button type="submit"><b>Send</b></button></form></div>`;
}

/* Events, calendar, me */
function events() {
  const rows = EVENTS.map((e, i) => {
    const going = state.rsvp[e.id] ?? !!e.going;
    return `<li class="club" style="${style(i)}"><span class="av">${e.ab}</span><div class="cl-main"><b>${E(e.title)}</b><span>${e.day} ${e.date}, ${e.t}, ${E(e.club)}</span></div><div class="cl-meta"><button class="rsvp" data-rsvp="${e.id}" aria-pressed="${going}"><span>${going ? 'Going \u2713' : 'Join'}</span></button></div></li>`;
  }).join('');
  return `<div class="home">${top('Events', 'From your clubs, next 7 days')}<div class="scroll"><div class="section-gap"></div><ul class="clubs rows ${state.look === 8 ? 'glass-list' : ''}">${rows}</ul></div>${tabs()}</div>`;
}
function calendar() {
  const rows = TODAY.map((s, i) => `<li class="club" style="${style(i)}"><span class="av">${s.ab}</span><div class="cl-main"><b>${E(s.n)}</b><span>${E(s.where)}</span></div><div class="cl-meta"><time>${s.t} to ${s.end}</time>${s.now ? '<i>Now</i>' : ''}</div></li>`).join('');
  return `<div class="home">${top('Friday, Dec 4', 'Your day')}${nextBox('Your meeting')}<div class="scroll"><ul class="clubs rows ${state.look === 8 ? 'glass-list' : ''}">${rows}</ul></div>${tabs()}</div>`;
}
function me() {
  const b = state.bio, ed = state.editing;
  const field = (k, label, chips) => `<section class="today field"><div class="lbl">${label}</div>${ed ? `<textarea name="${k}" rows="2">${E(b[k])}</textarea>` : chips ? `<div class="chips">${b[k].split(',').map(x => `<span>${E(x.trim())}</span>`).join('')}</div>` : `<div class="main">${E(b[k])}</div>`}</section>`;
  const looks = LOOKS.map(([n, name]) => `<button data-look="${n}" aria-pressed="${state.look === n}" title="${name}"><span>${n}</span></button>`).join('');
  return `<div class="home"><div class="scroll">${top(E(b.name), b.line)}<form data-bio>${field('ask', 'Ask me about', true)}${field('looking', 'Looking for')}${field('fact', 'Proudest project')}<section class="today field"><div class="lbl">My clubs</div><div class="chips">${CLUBS.map(c => `<span>${E(c.name)}</span>`).join('')}</div></section><div class="edit-row">${ed ? '<button type="submit">Save bio</button><button type="button" data-cancel>Cancel</button>' : '<button type="button" data-edit>Edit bio</button>'}</div></form><section class="today field"><div class="lbl">Change the look</div></section><div class="me-looks">${looks}</div></div>${tabs()}</div>`;
}

/* Render */
const $screen = document.getElementById('screen');
const $looks = document.getElementById('looks');
function render() {
  $screen.className = `screen t${state.look}`;
  $screen.innerHTML = (state.club ? chat() : { clubs: home, events, calendar, me }[state.tab]()) + '<div class="toast" id="toast" role="status" aria-live="polite"></div>';
  if ($looks) $looks.innerHTML = LOOKS.map(([n, name]) => `<button data-look="${n}" aria-pressed="${state.look === n}"><b>${n}</b>${name}</button>`).join('');
  const body = document.getElementById('chbody'); if (body) body.scrollTop = body.scrollHeight;
  const u = new URL(location.href); u.searchParams.set('look', state.look); history.replaceState(null, '', u);
}
let toastTimer;
function toast(text) {
  const t = document.getElementById('toast'); if (!t) return;
  t.textContent = text; t.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 1600);
}
function openClub(id) { state.club = id; state.read[id] = true; persist(); render(); const i = $screen.querySelector('.ch-input input'); i && i.focus({ preventScroll: true }); }

document.addEventListener('click', e => {
  const el = e.target.closest('[data-club],[data-tab],[data-back],[data-vote],[data-rsvp],[data-look],[data-edit],[data-cancel],[data-reset]');
  if (!el) return;
  const d = el.dataset;
  if (d.club) return openClub(d.club);
  if (d.tab) { state.tab = d.tab; state.club = null; return render(); }
  if ('back' in d) { state.club = null; return render(); }
  if (d.vote !== undefined) { const j = Number(d.vote); state.vote = state.vote === j ? null : j; persist(); render(); return toast(state.vote === null ? 'Vote removed' : 'Vote counted'); }
  if (d.rsvp) { const ev = EVENTS.find(x => x.id === d.rsvp); const now = !(state.rsvp[d.rsvp] ?? !!ev.going); state.rsvp[d.rsvp] = now; persist(); render(); return toast(now ? 'Added to your calendar' : 'Removed from your calendar'); }
  if (d.look) { state.look = Number(d.look); persist(); render(); return toast(LOOKS[state.look - 1][1]); }
  if ('edit' in d) { state.editing = true; return render(); }
  if ('cancel' in d) { state.editing = false; return render(); }
  if ('reset' in d) { try { localStorage.removeItem('imsac2:state'); } catch {} location.search = `?look=${state.look}`; }
});
document.addEventListener('keydown', e => {
  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('li[data-club]')) { e.preventDefault(); openClub(e.target.dataset.club); }
  if (e.key === 'Escape' && state.club) { state.club = null; render(); }
});
document.addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target;
  if ('send' in f.dataset) {
    const text = f.m.value.trim(); if (!text) return;
    (state.sent[state.club] ||= []).push({ me: true, text });
    persist(); render();
    const list = state.sent[state.club]; list.at(-1).fresh = true; render(); delete list.at(-1).fresh;
    const i = $screen.querySelector('.ch-input input'); i && i.focus({ preventScroll: true });
  }
  if ('bio' in f.dataset) {
    for (const k of ['ask', 'looking', 'fact']) if (f[k]) state.bio[k] = f[k].value.trim() || defaultBio[k];
    state.editing = false; persist(); render(); toast('Bio saved');
  }
});
setInterval(() => { const c = document.querySelector('[data-countdown]'); if (c) c.textContent = countdown(); }, 30000);
render();
})();
