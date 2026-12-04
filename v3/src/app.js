(() => {
'use strict';
const E = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const store = {
  get(k, d) { try { const v = localStorage.getItem('imsac3:' + k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem('imsac3:' + k, JSON.stringify(v)); } catch {} }
};
const P = {
  home: 'M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1Z',
  cal: 'M8 2v4m8-4v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z',
  plus: 'M12 5v14M5 12h14',
  chat: 'M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8Z',
  user: 'M20 21v-2a5 5 0 0 0-5-5H9a5 5 0 0 0-5 5v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z',
  heart: 'M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z',
  star: 'm12 2.8 2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9Z',
  share: 'm22 2-7 20-4-9-9-4ZM22 2 11 13',
  search: 'M10.5 18a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15ZM16 16l5 5',
  back: 'm15 5-7 7 7 7',
  phone: 'M7 2h10a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1Zm4 17h2',
  tv: 'M3 5h18v12H3ZM8 21h8M12 17v4'
};
const I = (n, cls = '') => `<svg class="icon ${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[n]}"/></svg>`;

/* ---------- Data. Clubs and Alejandro's schedule are real; posts, counts, and messages are sample. ---------- */
const DAYS = [
  { k: 'fri', d: 'Fri', n: 4, label: 'Today' }, { k: 'sat', d: 'Sat', n: 5 }, { k: 'sun', d: 'Sun', n: 6 },
  { k: 'mon', d: 'Mon', n: 7 }, { k: 'tue', d: 'Tue', n: 8 }, { k: 'wed', d: 'Wed', n: 9 }, { k: 'thu', d: 'Thu', n: 10 }
];
const DAY_NAME = { mon: 'Monday', tue: 'Tuesday', wed: 'Wednesday', thu: 'Thursday', fri: 'Friday', sat: 'Saturday', sun: 'Sunday' };
const CLUBS = [
  { id: 'socc', name: 'Sophomore Class Club', ab: 'SC', c: '#C9D2FF', day: 'wed', t: '2:30', end: '3:20', place: 'The Center', topic: 'Prom fundraiser numbers and the movie night plan', mine: true, role: 'President', members: 48 },
  { id: 'aero', name: 'AEROspace Club', ab: 'AE', c: '#FFD7E3', day: 'tue', t: '7:00', end: '8:00 pm', place: 'IN2', topic: 'Fin design review before the launch', mine: true, members: 36 },
  { id: 'ssac', name: 'Student Safety Advisory Council', ab: 'SS', c: '#FFE7A8', day: 'thu', t: '2:00', end: '2:45', place: 'Room shared in chat', topic: 'Student feedback on campus safety', mine: true, members: 14 },
  { id: 'alma', name: 'Alma Latina', ab: 'AL', c: '#CFF3E1', day: 'mon', t: '8:00', end: '9:00 pm', place: 'The Commons', topic: 'Posada planning', mine: true, members: 52 },
  { id: 'talent', name: 'TALENT', ab: 'TA', c: '#E6DBFF', day: 'mon', t: '7:00', end: '8:00 pm', place: 'IN2', topic: 'Pitch practice', mine: true, members: 29 },
  { id: 'ise', name: 'IMSA Society of Engineers', ab: 'SE', c: '#D6EEFF', day: 'thu', t: '7:30', end: '8:30 pm', place: 'B-wing lab', topic: 'Soldering workshop', mine: true, members: 41 },
  { id: 'phys', name: 'Physics Club', ab: 'PC', c: '#FFDCC7', day: 'tue', t: '8:00', end: '9:00 pm', place: 'A-wing', topic: 'Problem set 6 walkthrough', mine: true, members: 33 },
  { id: 'isp', name: 'IMSA Student Productions', ab: 'SP', c: '#F3D9FF', day: 'sun', t: '1:00', end: '4:00 pm', place: 'Auditorium', topic: 'Set build crew call', mine: true, members: 27 },
  { id: 'promise', name: 'PROMISE tutors', ab: 'PT', c: '#D3F5D0', day: 'sat', t: '9:00', am: true, end: '12:00', place: 'A-wing', topic: 'Algebra review with 9th graders', mine: true, members: 22 },
  { id: 'lead', name: 'LEAD', ab: 'LD', c: '#FFE0B8', day: 'wed', t: '8:30', end: '9:30 pm', place: 'Your LEAD room', topic: 'Leadership reflection', mine: true, members: 18 },
  { id: 'im', name: 'Intramurals', ab: 'IM', c: '#C8F0F0', day: 'fri', t: '7:00', end: '9:00 pm', place: 'Gym', topic: 'Basketball, sign-ups close Sunday', mine: true, members: 80 },
  { id: 'invest', name: 'Investment Club', ab: 'IC', c: '#DDF3C4', day: 'tue', t: '8:30', end: '9:15 pm', place: 'Library', topic: 'Mock portfolio check-in', members: 34 },
  { id: 'mun', name: 'Model UN', ab: 'UN', c: '#D9E2FF', day: 'tue', t: '7:30', end: '8:30 pm', place: 'A-wing', topic: 'Committee practice', members: 45 },
  { id: 'chess', name: 'Chess Club', ab: 'CC', c: '#E9E9EE', day: 'mon', t: '7:00', end: '8:30 pm', place: 'Library', topic: 'Open play and a blitz bracket', members: 30 },
  { id: 'film', name: 'Film Society', ab: 'FS', c: '#FFD1D1', day: 'fri', t: '8:00', end: '10:00 pm', place: 'Auditorium', topic: 'Screening night', members: 58 },
  { id: 'kpop', name: 'K-pop Dance', ab: 'KD', c: '#FFD6F0', day: 'fri', t: '6:00', end: '7:30 pm', place: 'Dance studio', topic: 'Showcase rehearsal', members: 40 },
  { id: 'robot', name: 'Robotics', ab: 'RB', c: '#D2E4FF', day: 'sat', t: '10:00', am: true, end: '2:00 pm', place: 'IN2', topic: 'Drivetrain build', members: 38 },
  { id: 'green', name: 'Environmental Club', ab: 'EC', c: '#CDEFD9', day: 'wed', t: '7:00', end: '8:00 pm', place: 'The Commons', topic: 'Campus composting pilot', members: 26 },
  { id: 'code', name: 'Coding Club', ab: 'CO', c: '#E0E4F0', day: 'thu', t: '8:00', end: '9:00 pm', place: 'IN2', topic: 'Hack night', members: 51 },
  { id: 'art', name: 'Art Club', ab: 'AR', c: '#FFE9CC', day: 'sun', t: '3:00', end: '5:00 pm', place: 'Art room', topic: 'Holiday card painting', members: 24 },
  { id: 'debate', name: 'Debate Team', ab: 'DB', c: '#E5DCFF', day: 'thu', t: '7:00', end: '8:30 pm', place: 'B-wing', topic: 'Practice rounds', members: 32 }
];
const club = id => CLUBS.find(c => c.id === id);
const POSTS = [
  { id: 'bowl', type: 'reach', by: 'Residence Life', ab: 'RL', c: '#15172A', ci: '#fff', ago: '2h', title: 'Bowling night', date: { d: 'Sat', n: 12, m: 'Dec' }, time: '6:30 to 9:30 pm', where: 'Bus from the main circle', cost: '$5', spots: 24, filled: 17, closes: 'Wednesday at 11:59 pm', pc: '#C9D2FF', deco: 'pins', likes: 64,
    caption: 'Shoes and two games included. The bus leaves at 6:15.' },
  { id: 'mall', type: 'reach', by: 'Residence Life', ab: 'RL', c: '#15172A', ci: '#fff', ago: '5h', title: 'Fox Valley Mall run', date: { d: 'Sun', n: 6, m: 'Dec' }, time: '1:00 to 5:00 pm', where: 'Fox Valley Mall, Aurora', cost: 'Free', spots: 30, filled: 26, closes: 'Saturday at noon', pc: '#FFE7A8', deco: 'bags', likes: 88,
    caption: 'Last shopping trip before finals. Four spots left.' },
  { id: 'movie', type: 'club', club: 'socc', ago: '6h', title: 'Class movie night', date: { d: 'Fri', n: 11, m: 'Dec' }, time: '8:00 pm', where: 'The Center', pc: '#15172A', pi: '#fff', deco: 'stars', likes: 41,
    caption: 'The poll picked movie night. Snacks are $1 and every dollar goes to prom.' },
  { id: 'tramp', type: 'req', by: 'Jordan', ab: 'JO', c: '#FFD7E3', grade: 'Class of 2028', ago: '1d', q: 'Trampoline park trip?', why: 'Sky Zone is 20 minutes away. A Saturday afternoon would be perfect after finals.', votes: 31, status: 'Res Life is reviewing this' },
  { id: 'skate', type: 'reach', by: 'Residence Life', ab: 'RL', c: '#15172A', ci: '#fff', ago: '1d', title: 'Ice skating downtown', date: { d: 'Sun', n: 13, m: 'Dec' }, time: '2:00 to 7:00 pm', where: 'Maggie Daley Park, Chicago', cost: '$10, skates included', spots: 40, filled: 12, closes: 'Thursday at 11:59 pm', pc: '#CFF3E1', deco: 'snow', likes: 57,
    caption: 'Skate the ribbon, then walk the holiday lights on the way back to the bus.' },
  { id: 'launch', type: 'club', club: 'aero', ago: '1d', title: 'Launch day', date: { d: 'Sat', n: 5, m: 'Dec' }, time: '1:00 pm', where: 'South field', pc: '#FFD7E3', deco: 'burst', likes: 23,
    caption: 'Weather permitting: winds under 10 mph. Everyone is welcome to watch.' },
  { id: 'costco', type: 'req', by: 'Priya', ab: 'PR', c: '#FFE7A8', grade: 'Class of 2029', ago: '2d', q: 'Costco run before winter break', why: 'Snacks for finals week. Split carts by hall.', votes: 22 },
  { id: 'posada', type: 'club', club: 'alma', ago: '2d', title: 'Posada night', date: { d: 'Fri', n: 11, m: 'Dec' }, time: '7:00 pm', where: 'The Commons', pc: '#FFC53D', deco: 'burst', likes: 49,
    caption: 'Tamales, music, and piñatas. Everyone is invited, not just members.' },
  { id: 'pancake', type: 'reach', by: 'Residence Life', ab: 'RL', c: '#15172A', ci: '#fff', ago: '3d', title: 'Late-night pancakes', date: { d: 'Sun', n: 13, m: 'Dec' }, time: '9:00 pm', where: 'Every hall lounge', cost: 'Free', open: true, pc: '#FFDCC7', deco: 'circles', likes: 102,
    caption: 'Finals fuel. No sign-up, just show up.' }
];
const CHATS = {
  socc: [
    { who: 'Maya', text: 'Prom fundraiser order form just passed 40 orders' },
    { who: 'Jordan', text: 'Can someone cover concessions Tuesday at 4:45?' },
    { me: true, text: 'I can take Tuesday. Logging the orders in the profit sheet now.' },
    { who: 'Priya', text: 'Movie night won the poll, 18 votes to 11' }
  ],
  aero: [
    { who: 'Ana', text: 'Fins are printed and drying' },
    { me: true, text: 'I can bring my OpenRocket file from Toulouse so we can compare stability.' },
    { who: 'Dev', text: 'Launch moved to Saturday if winds stay under 10 mph' }
  ],
  ssac: [{ who: 'Rae', text: 'Thursday agenda is posted, add your items' }],
  alma: [{ who: 'Luis', text: 'Who is bringing a speaker for the posada?' }, { who: 'Sofi', text: 'Bring menu ideas Monday' }],
  talent: [{ who: 'Nate', text: 'Pitch practice moved to Monday' }],
  ise: [{ who: 'Kai', text: 'Who has the soldering kit?' }],
  phys: [{ who: 'Lena', text: 'Problem set 6 solutions are up' }],
  isp: [{ who: 'Jo', text: 'Crew call for the set build on Sunday' }],
  promise: [{ who: 'Ms. R', text: 'Saturday: algebra review with the 9th graders' }],
  lead: [{ who: 'Sam', text: 'Reflection due before Wednesday night' }],
  im: [{ who: 'Theo', text: 'Basketball sign-ups close Sunday' }]
};
const UNREAD = { socc: 3, aero: 5, alma: 2, ise: 1 };
const QUICK = ["I can't make this meeting", 'Running 5 min late', "I'll be there", 'Can someone send notes?'];
const DEFAULT_BIO = { ask: 'Rockets and aerospace, investing, running a small business', looking: 'People to help build IMSA Connect', fact: 'Led a model rocket team at INSA Toulouse with Airbus engineers' };

/* ---------- State ---------- */
const s0 = store.get('state', {});
const S = {
  mode: new URLSearchParams(location.search).get('mode') === 'campus' ? 'campus' : (s0.mode || 'phone'),
  tab: 'home', chat: null, filter: 'all', day: 'fri', scope: 'all', q: '', editing: false,
  follow: s0.follow || Object.fromEntries(CLUBS.filter(c => c.mine).map(c => [c.id, true])),
  liked: s0.liked || {}, signed: s0.signed || {}, voted: s0.voted || {}, read: s0.read || {},
  sent: s0.sent || {}, myReqs: s0.myReqs || [], bio: s0.bio || { ...DEFAULT_BIO }
};
const save = () => store.set('state', { mode: S.mode, follow: S.follow, liked: S.liked, signed: S.signed, voted: S.voted, read: S.read, sent: S.sent, myReqs: S.myReqs, bio: S.bio });
const inClub = id => !!club(id)?.mine;
const myChats = () => CLUBS.filter(c => c.mine);
const unread = id => S.read[id] ? 0 : (UNREAD[id] || 0);
const totalUnread = () => myChats().reduce((a, c) => a + unread(c.id), 0);
const msgs = id => [...(CHATS[id] || []), ...(S.sent[id] || [])];
const allPosts = () => [...S.myReqs, ...POSTS];

/* ---------- Pieces ---------- */
const deco = (kind, col = 'rgba(255,255,255,.55)') => {
  const shapes = {
    pins: `<circle cx="60" cy="40" r="22" fill="${col}"/><circle cx="100" cy="70" r="14" fill="${col}"/><circle cx="62" cy="96" r="9" fill="${col}"/>`,
    bags: `<rect x="40" y="40" width="60" height="70" rx="10" fill="${col}"/><path d="M55 40c0-14 30-14 30 0" stroke="${col}" stroke-width="7" fill="none"/>`,
    stars: `<path d="M80 18l9 26h27l-22 16 8 27-22-16-22 16 8-27-22-16h27z" fill="#FFC53D"/>`,
    snow: `<g stroke="${col}" stroke-width="7" stroke-linecap="round"><path d="M75 20v100M30 45l90 50M30 95l90-50"/></g>`,
    burst: `<path d="M75 10l12 38 38-12-26 30 30 24-40 2 4 40-26-30-26 30 4-40-40-2 30-24-26-30 38 12z" fill="${col}"/>`,
    circles: `<circle cx="75" cy="75" r="50" fill="none" stroke="${col}" stroke-width="10"/><circle cx="75" cy="75" r="22" fill="${col}"/>`
  };
  return `<svg class="deco" viewBox="0 0 150 150" aria-hidden="true">${shapes[kind] || shapes.circles}</svg>`;
};
const tabbar = () => {
  const t = [['home', 'home', 'Home'], ['cal', 'cal', 'Club calendar'], ['new', 'plus', 'Request an event'], ['chats', 'chat', 'Chats'], ['me', 'user', 'Profile']];
  return `<nav class="tabbar" aria-label="Sections">${t.map(([k, ic, label]) => `<button data-tab="${k}" aria-label="${label}" ${S.tab === k && !S.chat ? 'aria-current="page"' : ''} class="${k === 'new' ? 'plus' : ''}">${I(ic)}${k === 'chats' && totalUnread() ? `<span class="dot">${totalUnread()}</span>` : ''}</button>`).join('')}</nav>`;
};
function postHead(p) {
  if (p.type === 'club') { const c = club(p.club); return `<div class="post-h"><span class="av sq" style="--c:${c.c}">${c.ab}</span><div><b>${E(c.name)}</b><small>${p.ago}</small></div><span class="tag club">Club event</span></div>`; }
  if (p.type === 'req') return `<div class="post-h"><span class="av" style="--c:${p.c}">${p.ab}</span><div><b>${E(p.by)}</b><small>${E(p.grade)}, ${p.ago}</small></div><span class="tag req">Student request</span></div>`;
  return `<div class="post-h"><span class="av" style="--c:${p.c};color:${p.ci}">${p.ab}</span><div><b>${E(p.by)}</b><small>${p.ago}</small></div><span class="tag">${p.open ? 'Open to all' : 'REACH trip'}</span></div>`;
}
function postCard(p) {
  if (p.type === 'req') {
    const on = !!S.voted[p.id], n = p.votes + (on ? 1 : 0);
    return `<article class="post">${postHead(p)}<div class="req-card"><div class="q">${E(p.q)}</div>${p.why ? `<p>${E(p.why)}</p>` : ''}<div class="meta"><span class="count"><b>${n}</b>students would go</span><button class="vote" data-vote="${p.id}" aria-pressed="${on}">${on ? "You'd go" : "I'd go"}</button></div>${p.status ? `<span class="req-status">${E(p.status)}</span>` : ''}</div></article>`;
  }
  const liked = !!S.liked[p.id], likes = p.likes + (liked ? 1 : 0);
  const signed = !!S.signed[p.id];
  let foot = '';
  if (p.type === 'reach' && !p.open) {
    const filled = p.filled + (signed ? 1 : 0), left = p.spots - filled;
    foot = `<div class="spots"><b>${left} of ${p.spots} spots left</b>, ${E(p.cost)}. Sign-up closes ${E(p.closes)}.<div class="bar"><i style="width:${Math.round(filled / p.spots * 100)}%"></i></div></div><div class="cta"><button class="btn primary ${signed ? 'done' : ''}" data-signup="${p.id}">${signed ? 'Signed up on REACH ✓' : 'Sign up on REACH'}</button></div>`;
  } else {
    foot = `<div class="cta"><button class="btn ${signed ? 'primary done' : 'ghost'}" data-signup="${p.id}">${signed ? 'Going ✓' : "I'm going"}</button></div>`;
  }
  return `<article class="post">${postHead(p)}<div class="poster" style="--pc:${p.pc};${p.pi ? `--pi:${p.pi}` : ''}">${deco(p.deco)}<div class="big">${E(p.title)}</div><div class="when"><span class="where">${E(p.time)}<br>${E(p.where)}</span><span class="date"><small>${p.date.d}</small><b>${p.date.n}</b></span></div></div><div class="acts"><button data-like="${p.id}" class="${liked ? 'on' : ''}" aria-pressed="${liked}" aria-label="Interested">${I('heart', liked ? 'fill' : '')}${likes} interested</button><span class="spacer"></span><button data-share="${p.id}" aria-label="Share">${I('share')}</button></div><p class="caption">${E(p.caption)}</p>${foot}</article>`;
}

/* ---------- Screens ---------- */
function home() {
  const following = CLUBS.filter(c => S.follow[c.id]);
  const stories = `<div class="stories"><button class="story add" data-tab="new"><div class="ring"><span>+</span></div><b>Request</b></button><button class="story" data-filter="reach"><div class="ring"><span style="--c:#15172A;color:#fff">RL</span></div><b>Res Life</b></button>${following.map(c => `<button class="story" data-open="${c.id}"><div class="ring ${unread(c.id) ? '' : 'seen'}"><span style="--c:${c.c}">${c.ab}</span></div><b>${E(c.name.split(' ')[0])}</b></button>`).join('')}</div>`;
  const chips = [['all', 'For you'], ['reach', 'REACH trips'], ['club', 'Club events'], ['req', 'Requests']].map(([k, l]) => `<button class="chip" data-filter="${k}" aria-pressed="${S.filter === k}">${l}</button>`).join('');
  const posts = allPosts().filter(p => S.filter === 'all' || p.type === S.filter || (S.filter === 'reach' && p.open))
    .filter(p => p.type !== 'club' || S.follow[p.club] || S.filter === 'club');
  return `<div class="view" id="view"><header class="appbar"><h1>IMSA Connect</h1><div class="actions"><button data-filter="reach" aria-label="REACH trips">${I('star')}</button><button data-tab="chats" aria-label="Chats">${I('chat')}${totalUnread() ? `<span class="dot">${totalUnread()}</span>` : ''}</button></div></header>${stories}<div class="chips">${chips}</div>${posts.map(postCard).join('') || '<p class="empty">Nothing here yet.</p>'}</div>${tabbar()}`;
}
function calendar() {
  const day = DAYS.find(d => d.k === S.day);
  const q = S.q.toLowerCase();
  const list = CLUBS.filter(c => c.day === S.day && (S.scope === 'all' || S.follow[c.id]) && (!q || (c.name + c.topic + c.place).toLowerCase().includes(q)))
    .sort((a, b) => toMin(a) - toMin(b));
  const rows = list.map(c => `<div class="meet"><div class="time">${c.t}${c.am ? ' am' : ''}<small>to ${c.end}</small></div><div class="body"><b>${E(c.name)}${c.mine ? '<span class="mine">Member</span>' : ''}</b><span>${E(c.place)}</span><em>${E(c.topic)}</em></div><button class="follow" data-follow="${c.id}" aria-pressed="${!!S.follow[c.id]}">${S.follow[c.id] ? 'Following' : 'Follow'}</button></div>`).join('');
  return `<div class="view" id="view"><header class="appbar"><h1>Club calendar</h1></header><p class="sub-h">Every club's meetings, not just yours.</p><div class="days" role="group" aria-label="Day">${DAYS.map(d => `<button class="day" data-day="${d.k}" aria-pressed="${S.day === d.k}">${d.label || d.d}<b>${d.n}</b></button>`).join('')}</div><label class="search">${I('search')}<input data-q value="${E(S.q)}" placeholder="Search clubs, rooms, topics" aria-label="Search clubs"></label><div class="chips" style="padding-top:2px"><button class="chip" data-scope="all" aria-pressed="${S.scope === 'all'}">All clubs</button><button class="chip" data-scope="following" aria-pressed="${S.scope === 'following'}">Following</button></div>${rows || `<p class="empty">No ${S.scope === 'following' ? 'followed ' : ''}clubs meet ${day.label ? 'today' : 'on ' + DAY_NAME[day.k]}.</p>`}</div>${tabbar()}`;
}
const toMin = c => { let [h, m] = c.t.split(':').map(Number); if (!c.am && h < 12 && (h < 8 || /pm/.test(c.end))) h += 12; return h * 60 + m; };
function chats() {
  const rows = myChats().map(c => { const last = msgs(c.id).at(-1); const u = unread(c.id); return `<button class="chat-row ${u ? 'unread' : ''}" data-open="${c.id}"><span class="av" style="--c:${c.c}">${c.ab}</span><span class="mid"><b>${E(c.name)}</b><span>${last.note ? 'You: ' + E(last.note) : `${last.me ? 'You' : E(last.who)}: ${E(last.text)}`}</span></span><span class="end">${S.sent[c.id]?.length ? 'Now' : ''}${u ? `<i>${u}</i>` : ''}</span></button>`; }).join('');
  return `<div class="view" id="view"><header class="appbar"><h1>Chats</h1></header><p class="sub-h" style="margin-bottom:6px">Group chats for the ${myChats().length} clubs you're in.</p>${rows}</div>${tabbar()}`;
}
function convo() {
  const c = club(S.chat);
  const body = msgs(c.id).map(m => m.note ? `<div class="note ${m.fresh ? 'msg new' : ''}"><b>You</b> ${E(m.note)}</div>` : `<div class="msg ${m.me ? 'me' : ''}${m.fresh ? ' new' : ''}"><span class="who">${m.me ? 'You' : E(m.who)}</span>${E(m.text)}</div>`).join('');
  return `<div class="view" id="view"><header class="convo-h"><button data-back aria-label="Back to chats">${I('back')}</button><span class="av" style="--c:${c.c}">${c.ab}</span><div><b>${E(c.name)}</b><small>${c.members} members${c.role ? `, you're ${c.role}` : ''}</small></div></header><div class="next-meet"><span>Next meeting: <b>${DAY_NAME[c.day]}, ${c.t}</b>, ${E(c.place)}</span><button class="btn small ghost" data-quick="0">Can't make it</button></div><div class="msgs" id="msgs">${body}</div></div><div class="quick">${QUICK.map((q, i) => `<button data-quick="${i}">${q}</button>`).join('')}</div><form class="composer" data-send><input name="m" autocomplete="off" placeholder="Message ${E(c.name)}" aria-label="Message ${E(c.name)}"><button type="submit">Send</button></form>`;
}
function request() {
  const kinds = ['Trip off campus', 'On campus', 'Food', 'Sports', 'Other'];
  return `<div class="view" id="view"><header class="appbar"><h1>Request an event</h1></header><p class="sub-h">Tell Res Life what you want to do. Other students can say they'd go, and the most-wanted ideas rise to the top.</p><form class="form" data-request><label>What should we do?<input name="q" required maxlength="60" placeholder="Trampoline park trip"></label><label>Type<span class="kinds">${kinds.map((k, i) => `<button type="button" class="chip" data-kind="${E(k)}" aria-pressed="${i === 0}">${k}</button>`).join('')}</span></label><label>When works best<select name="when"><option>This weekend</option><option>Next weekend</option><option>After finals</option><option>Anytime</option></select></label><label>Why would people go?<textarea name="why" rows="3" maxlength="160" placeholder="It's 20 minutes away and nobody has been yet."></textarea><span class="hint">Your name and class year show on the request.</span></label><button class="btn primary" type="submit">Post request</button></form></div>${tabbar()}`;
}
function me() {
  const b = S.bio, ed = S.editing;
  const signedList = POSTS.filter(p => S.signed[p.id]);
  const field = (k, label, pills) => `<div class="field"><div class="lbl">${label}</div>${ed ? `<textarea name="${k}" rows="2">${E(b[k])}</textarea>` : pills ? `<div class="pills">${b[k].split(',').map(x => `<span>${E(x.trim())}</span>`).join('')}</div>` : `<div class="val">${E(b[k])}</div>`}</div>`;
  return `<div class="view" id="view"><header class="appbar"><h1>Profile</h1></header><div class="profile-head"><div class="ring"><span>AV</span></div><div class="stats"><div><b>${myChats().length}</b>clubs</div><div><b>${Object.values(S.follow).filter(Boolean).length}</b>following</div><div><b>${signedList.length}</b>signed up</div></div></div><div class="bio-block"><h2>Alejandro Valadez</h2>SOCC President, Class of 2029</div><form data-bio>${field('ask', 'Ask me about', true)}${field('looking', 'Looking for')}${field('fact', 'Proudest project')}<div class="field"><div class="lbl">Signed up</div>${signedList.length ? `<div class="pills">${signedList.map(p => `<span>${E(p.title)}, ${p.date.d} ${p.date.n}</span>`).join('')}</div>` : '<div class="val" style="font-weight:400;color:var(--soft)">Nothing yet. Sign up from the feed.</div>'}</div><div class="cta" style="margin-bottom:20px">${ed ? '<button class="btn primary" type="submit">Save bio</button><button class="btn ghost" type="button" data-cancel>Cancel</button>' : '<button class="btn ghost" type="button" data-edit>Edit bio</button>'}</div></form></div>${tabbar()}`;
}

/* ---------- Campus screen (lobby TV) ---------- */
let featureIdx = 0;
function campus() {
  const trips = POSTS.filter(p => p.type === 'reach');
  const f = trips[featureIdx % trips.length];
  const left = f.open ? null : f.spots - f.filled - (S.signed[f.id] ? 1 : 0);
  const big = POSTS.filter(p => p.type !== 'req' && p.id !== f.id).slice(0, 3);
  const todayClubs = CLUBS.filter(c => c.day === 'fri').sort((a, b) => toMin(a) - toMin(b));
  const reqs = allPosts().filter(p => p.type === 'req').sort((a, b) => b.votes - a.votes);
  const now = new Date();
  return `<div class="tv" role="img" aria-label="Campus screen showing ${E(f.title)}"><header><h1>IMSA Connect</h1><div class="clock" id="clock">${now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}<small>Friday, December 4</small></div></header><section class="feature" style="--pc:${f.pc}">${deco(f.deco)}<div class="kicker">${f.open ? 'Open to everyone' : 'REACH trip. Sign up in the app.'}</div><div class="big">${E(f.title)}</div><div class="row"><div class="facts">${f.date.d}, Dec ${f.date.n}<br>${E(f.time)}<br>${E(f.where)}</div>${left !== null ? `<div class="left"><b>${left}</b>spots left</div>` : ''}</div></section><section class="side"><h2>Coming up</h2>${big.map(p => `<div class="up"><div class="d"><small>${p.date.d}</small><b>${p.date.n}</b></div><div><b class="t">${E(p.title)}</b><span>${E(p.time)}, ${E(p.where)}</span></div></div>`).join('')}<h2>Clubs meeting tonight</h2><div class="today-clubs">${todayClubs.map(c => `<div><b>${E(c.name)}</b>${c.t}, ${E(c.place)}</div>`).join('')}</div></section><footer><span>Students are asking for: ${reqs.map(r => `${E(r.q)} (${r.votes + (S.voted[r.id] ? 1 : 0)} would go)`).join('   •   ')}   •   Post your own idea in IMSA Connect</span></footer></div>`;
}

/* ---------- Render ---------- */
const $stage = document.getElementById('stage-main');
const $modes = document.getElementById('modes');
function render(keepScroll) {
  const prev = document.getElementById('view')?.scrollTop || 0;
  if (S.mode === 'campus') { $stage.innerHTML = campus(); }
  else {
    const inner = S.chat ? convo() : { home, cal: calendar, new: request, chats, me }[S.tab]();
    $stage.innerHTML = `<div class="phone"><main class="screen" id="screen">${inner}<div class="toast" id="toast" role="status" aria-live="polite"></div></main></div>`;
  }
  $modes.innerHTML = [['phone', 'phone', 'Phone app', 'What students use'], ['campus', 'tv', 'Campus screen', 'Lobby TV for big events']].map(([k, ic, l, d]) => `<button data-mode="${k}" aria-pressed="${S.mode === k}">${I(ic)}<span>${l}<small>${d}</small></span></button>`).join('');
  fit();
  const v = document.getElementById('view'); if (v && keepScroll) v.scrollTop = prev;
  const m = document.getElementById('msgs'); if (m) { const vv = document.getElementById('view'); vv.scrollTop = vv.scrollHeight; }
}
function fit() {
  const ph = document.querySelector('.phone'); if (!ph) return;
  if (innerWidth <= 860) { ph.style.zoom = ''; return; }
  const room = innerHeight - (document.body.classList.contains('demoing') ? 120 : 40);
  ph.style.zoom = Math.min(1, room / 822).toFixed(3);
}
addEventListener('resize', fit);
let tt;
function toast(text) { const t = document.getElementById('toast'); if (!t) return; t.textContent = text; t.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('show'), 1800); }
function openChat(id) { if (!inClub(id)) { S.tab = 'cal'; S.day = club(id).day; render(); return; } S.chat = id; S.read[id] = true; save(); render(); }
function push(id, m) { (S.sent[id] ||= []).push(m); save(); m.fresh = true; render(); delete m.fresh; }

document.addEventListener('click', e => {
  const el = e.target.closest('button,[data-mode]'); if (!el) return;
  const d = el.dataset;
  if (d.mode) { S.mode = d.mode; save(); return render(); }
  if (d.tab) { S.tab = d.tab; S.chat = null; S.editing = false; return render(); }
  if (d.filter) { S.tab = 'home'; S.chat = null; S.filter = d.filter; return render(); }
  if (d.open) return openChat(d.open);
  if ('back' in d) { S.chat = null; S.tab = 'chats'; return render(); }
  if (d.like) { S.liked[d.like] = !S.liked[d.like]; save(); render(true); return; }
  if (d.share) return toast('Link copied');
  if (d.signup) {
    const p = POSTS.find(x => x.id === d.signup); S.signed[p.id] = !S.signed[p.id]; save(); render(true);
    return toast(S.signed[p.id] ? (p.type === 'reach' && !p.open ? `Signed up for ${p.title}` : `You're going to ${p.title}`) : 'Sign-up removed');
  }
  if (d.vote) { S.voted[d.vote] = !S.voted[d.vote]; save(); render(true); return toast(S.voted[d.vote] ? 'Res Life can see one more vote' : 'Vote removed'); }
  if (d.day) { S.day = d.day; return render(); }
  if (d.scope) { S.scope = d.scope; return render(); }
  if (d.follow) { const c = club(d.follow); S.follow[c.id] = !S.follow[c.id]; save(); render(true); return toast(S.follow[c.id] ? `Following ${c.name}` : `Unfollowed ${c.name}`); }
  if (d.quick !== undefined) {
    const i = Number(d.quick), c = club(S.chat);
    if (i === 0) { push(c.id, { note: `won't be at ${DAY_NAME[c.day]}'s meeting. Officers are notified.` }); return toast('Absence note sent to officers'); }
    return push(c.id, { me: true, text: QUICK[i] });
  }
  if (d.kind) { el.parentElement.querySelectorAll('[data-kind]').forEach(b => b.setAttribute('aria-pressed', b === el)); return; }
  if ('edit' in d) { S.editing = true; return render(); }
  if ('cancel' in d) { S.editing = false; return render(); }
  if ('reset' in d) { try { localStorage.removeItem('imsac3:state'); } catch {} location.href = location.pathname; }
});
document.addEventListener('input', e => {
  if ('q' in e.target.dataset) { S.q = e.target.value; const pos = e.target.selectionStart; render(); const i = document.querySelector('[data-q]'); i.focus(); i.setSelectionRange(pos, pos); }
});
document.addEventListener('submit', e => {
  e.preventDefault(); const f = e.target;
  if ('send' in f.dataset) { const t = f.m.value.trim(); if (!t) return; push(S.chat, { me: true, text: t }); document.querySelector('.composer input')?.focus(); }
  if ('request' in f.dataset) {
    const q = f.q.value.trim(); if (!q) return;
    const kind = f.querySelector('[data-kind][aria-pressed=true]')?.dataset.kind || 'Other';
    S.myReqs.unshift({ id: 'my' + Date.now(), type: 'req', by: 'Alejandro Valadez', ab: 'AV', c: '#C9D2FF', grade: 'Class of 2029', ago: 'Just now', q, why: [kind, f.when.value].join(', ') + (f.why.value.trim() ? `. ${f.why.value.trim()}` : ''), votes: 0, status: 'Sent to Res Life' });
    S.voted[S.myReqs[0].id] = true; save(); S.tab = 'home'; S.filter = 'all'; render(); toast('Request posted. Res Life can see it now.');
  }
  if ('bio' in f.dataset) { for (const k of ['ask', 'looking', 'fact']) if (f[k]) S.bio[k] = f[k].value.trim() || DEFAULT_BIO[k]; S.editing = false; save(); render(); toast('Bio saved'); }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && S.chat) { S.chat = null; render(); } });
setInterval(() => {
  if (S.mode !== 'campus') return;
  featureIdx++; render();
}, 8000);
/* ---------- Auto demo and notes slide ---------- */
const sleep = ms => new Promise(r => setTimeout(r, ms));
let demoRun = 0;
function resetState() {
  Object.assign(S, { mode: 'phone', tab: 'home', chat: null, filter: 'all', day: 'fri', scope: 'all', q: '', editing: false,
    follow: Object.fromEntries(CLUBS.filter(c => c.mine).map(c => [c.id, true])), liked: {}, signed: {}, voted: {}, read: {}, sent: {}, myReqs: [], bio: { ...DEFAULT_BIO } });
  save();
}
function overlay(id, cls) { let el = document.getElementById(id); if (!el) { el = document.createElement('div'); el.id = id; el.className = cls; document.body.append(el); } return el; }
function caption(text, i, n) {
  const el = overlay('demo-cap', 'demo-cap');
  el.innerHTML = `<span class="step">${i} of ${n}</span><p>${text}</p><button data-demo-stop>Stop demo</button>`;
  el.classList.add('show');
}
async function tap(sel, run) {
  const el = document.querySelector(sel); if (!el || run !== demoRun) return;
  scrollIn(el, 'center'); await sleep(550);
  const r = el.getBoundingClientRect(), fx = overlay('tapfx', 'tapfx');
  fx.style.left = r.left + r.width / 2 + 'px'; fx.style.top = r.top + r.height / 2 + 'px';
  fx.classList.remove('go'); void fx.offsetWidth; fx.classList.add('go');
  await sleep(450); if (run !== demoRun) return; el.click(); await sleep(350);
}
async function type(sel, text, run) {
  const el = document.querySelector(sel); if (!el) return;
  el.focus(); el.value = '';
  for (const ch of text) { if (run !== demoRun) return; el.value += ch; await sleep(45); }
}
async function scrollTo(sel) { const el = document.querySelector(sel); if (el) scrollIn(el, 'start'); await sleep(900); }
function scrollIn(el, how) {
  const v = document.getElementById('view'); if (!v || !v.contains(el)) return;
  const z = parseFloat(document.querySelector('.phone')?.style.zoom) || 1;
  const vr = v.getBoundingClientRect(), er = el.getBoundingClientRect();
  if (how === 'center' && er.top > vr.top + 70 && er.bottom < vr.bottom - 40) return;
  const delta = how === 'start' ? er.top - vr.top - 110 * z : er.top - vr.top - vr.height / 2 + er.height / 2;
  v.scrollBy({ top: delta / z, behavior: 'smooth' });
}
const STEPS = [
  ['IMSA Connect puts Res Life events, every club, and your group chats in one app.', async () => { closeNotes(); resetState(); render(); }, 3200],
  ['Stories at the top are the clubs you follow. Residence Life trips lead the feed.', async () => {}, 3000],
  ['REACH trips show how many spots are left. One tap signs you up.', async r => { await tap('[data-signup="bowl"]', r); }, 2800],
  ['Scroll down for club events and student requests.', async () => { await scrollTo('[data-vote="tramp"]'); }, 1800],
  ['"I\'d go" shows Res Life which ideas students actually want.', async r => { await tap('[data-vote="tramp"]', r); }, 2600],
  ['Anyone can request an event with the + button.', async r => {
    await tap('[data-tab="new"]', r); await type('input[name=q]', 'Six Flags trip in spring', r);
    await tap('[data-kind="Trip off campus"]', r); await type('textarea[name=why]', 'Season opener weekend. Half the class has never been.', r);
    await tap('.form button[type=submit]', r); }, 3000],
  ['The club calendar lists every club\'s meetings, not just yours.', async r => { await tap('[data-tab="cal"]', r); }, 3000],
  ['Pick a day, see the room and topic, and follow a club to try it.', async r => { await tap('[data-day="tue"]', r); await tap('[data-follow="invest"]', r); }, 2800],
  ['Every club you are in has a group chat.', async r => { await tap('[data-tab="chats"]', r); await tap('[data-open="socc"]', r); }, 2600],
  ['Can\'t make a meeting? One tap tells the officers.', async r => { await tap('.next-meet [data-quick="0"]', r); }, 2800],
  ['Or just message the group.', async r => { await type('.composer input', 'Bringing the order sheet to the meeting', r); await tap('.composer button', r); }, 2400],
  ['Your profile holds a structured bio and everything you signed up for.', async r => { await tap('[data-tab="me"]', r); }, 3400],
  ['Campus screens show the same events as a lobby display, including what students are requesting.', async r => { await tap('[data-mode="campus"]', r); }, 7000]
];
async function playDemo() {
  const run = ++demoRun;
  document.body.classList.add('demoing'); fit();
  for (let i = 0; i < STEPS.length; i++) {
    if (run !== demoRun) return;
    const [text, act, wait] = STEPS[i];
    caption(text, i + 1, STEPS.length);
    await act(run); await sleep(wait);
  }
  if (run !== demoRun) return;
  stopDemo(); S.mode = 'phone'; S.tab = 'home'; S.chat = null; render(); openNotes();
}
function stopDemo() { demoRun++; document.body.classList.remove('demoing'); document.getElementById('demo-cap')?.classList.remove('show'); fit(); }
const AGENDA = [
  ['The app', 'What did they like? What felt confusing?'],
  ['Bio', 'Which fields should every student bio have?'],
  ['Ideas', 'Ideas to add'],
  ['Timeline', 'Deadlines and the first milestone'],
  ['Logistics', 'Who does what, and when is the next meeting?']
];
function openNotes() {
  const saved = store.get('notes', {});
  const el = overlay('notes', 'notes-slide');
  el.innerHTML = `<div class="notes-inner"><header><div><h1>Notes</h1><p>S&amp;E meeting, Friday, December 4, The Center</p></div><div class="notes-actions"><button data-copy-notes class="btn ghost small">Copy notes</button><button data-replay class="btn ghost small">Replay demo</button><button data-close-notes class="btn primary small">Back to the app</button></div></header><ol>${AGENDA.map(([h, q], i) => `<li><h2>${h}</h2><textarea data-note="${i}" rows="3" placeholder="${q}">${E(saved[i] || '')}</textarea></li>`).join('')}</ol></div>`;
  el.classList.add('show');
}
function closeNotes() { document.getElementById('notes')?.classList.remove('show'); }
document.addEventListener('click', e => {
  const b = e.target.closest('[data-play],[data-demo-stop],[data-close-notes],[data-copy-notes],[data-replay],[data-open-notes]'); if (!b) return;
  const d = b.dataset;
  if ('play' in d || 'replay' in d) { closeNotes(); playDemo(); }
  if ('demoStop' in d) stopDemo();
  if ('closeNotes' in d) closeNotes();
  if ('openNotes' in d) { stopDemo(); openNotes(); }
  if ('copyNotes' in d) {
    const n = store.get('notes', {});
    const text = 'S&E meeting notes, Dec 4\n\n' + AGENDA.map(([h], i) => `${i + 1}. ${h}\n${n[i] || ''}`).join('\n\n');
    navigator.clipboard?.writeText(text).then(() => { b.textContent = 'Copied'; }, () => { b.textContent = 'Copy failed'; });
  }
});
document.addEventListener('input', e => { if (e.target.dataset.note !== undefined) { const n = store.get('notes', {}); n[e.target.dataset.note] = e.target.value; store.set('notes', n); } });
render();
const qs = new URLSearchParams(location.search);
if (qs.get('demo') === 'autoplay') setTimeout(playDemo, 800);
if (qs.get('notes')) openNotes();
})();
