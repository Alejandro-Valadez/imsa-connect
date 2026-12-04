(() => {
'use strict';
const E = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const store = {
  get(k, d) { try { const v = localStorage.getItem('imsac5:' + k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem('imsac5:' + k, JSON.stringify(v)); } catch {} }
};
const P = {
  home: 'M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1Z',
  cal: 'M8 2v4m8-4v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z',
  plus: 'M12 8v8M8 12h8M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z',
  chat: 'M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8Z',
  user: 'M20 21v-2a5 5 0 0 0-5-5H9a5 5 0 0 0-5 5v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z',
  heart: 'M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z',
  share: 'm22 2-7 20-4-9-9-4ZM22 2 11 13',
  search: 'M10.5 18a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15ZM16 16l5 5',
  back: 'm15 5-7 7 7 7',
  x: 'm6 6 12 12M18 6 6 18',
  tv: 'M3 5h18v12H3ZM8 21h8M12 17v4',
  play: 'M7 4v16l13-8Z',
  check: 'm5 12.5 4.5 4.5L19 7',
  notes: 'M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9ZM14 3v6h6M8 13h8M8 17h5'
};
const I = (n, cls = '') => `<svg class="icon ${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[n]}"/></svg>`;

/* DATA */

/* ---------- State ---------- */
const s0 = store.get('state', {});
const fresh = () => ({
  follow: Object.fromEntries(CLUBS.filter(c => c.mine).map(c => [c.id, true])),
  liked: {}, signed: {}, voted: {}, read: {}, sent: {}, myReqs: [], bio: { ...DEFAULT_BIO }
});
const S = Object.assign({ tab: 'home', chat: null, filter: 'all', day: 'fri', scope: 'all', q: '', editing: false, creating: false, campus: false, loading: true }, fresh(), s0);
const qs = new URLSearchParams(location.search);
if (qs.get('view') === 'campus') S.campus = true;
const save = () => store.set('state', { follow: S.follow, liked: S.liked, signed: S.signed, voted: S.voted, read: S.read, sent: S.sent, myReqs: S.myReqs, bio: S.bio });
const myClubs = () => CLUBS.filter(c => c.mine);
const unread = id => S.read[id] ? 0 : (UNREAD[id] || 0);
const totalUnread = () => myClubs().reduce((a, c) => a + unread(c.id), 0);
const msgs = id => [...(CHATS[id] || []), ...(S.sent[id] || [])];
const allPosts = () => [...S.myReqs, ...POSTS];
const toMin = c => { let [h, m] = c.t.split(':').map(Number); if (!c.am && h < 12 && (h < 8 || /pm/.test(c.end))) h += 12; return h * 60 + m; };
const votes = r => r.votes + (S.voted[r.id] ? 1 : 0);

let FX = null; /* the one element that just changed; only it animates */
const fx = (k, id) => FX && FX[0] === k && FX[1] === id ? ' fx' : '';

/* ---------- Shared pieces ---------- */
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
const NAV = [['home', 'home', 'Home'], ['cal', 'cal', 'Club calendar'], ['chats', 'chat', 'Chats'], ['create', 'plus', 'Request an event'], ['me', 'user', 'Profile']];
function sidebar() {
  const items = NAV.map(([k, ic, label]) => {
    const cur = k !== 'create' && S.tab === k;
    const attr = k === 'create' ? 'data-create' : `data-tab="${k}"`;
    const dot = k === 'chats' && totalUnread() ? `<span class="dot num">${totalUnread()}</span>` : '';
    return `<button class="nav" ${attr} ${cur ? 'aria-current="page"' : ''} aria-label="${label}">${I(ic)}<span>${label}</span>${dot}</button>`;
  }).join('');
  return `<aside class="side" aria-label="Main"><div class="logo"><span class="mark">IC</span><span>IMSA Connect</span></div>${items}<div class="grow"></div><button class="nav small-nav" data-campus aria-label="Campus screen">${I('tv')}<span>Campus screen</span></button><button class="nav small-nav" data-play aria-label="Play demo">${I('play')}<span>Play demo</span></button><button class="nav small-nav" data-open-notes aria-label="Meeting notes">${I('notes')}<span>Meeting notes</span></button></aside>`;
}
function mobileBars() {
  const top = `<header class="mtop"><b>IMSA Connect</b><div class="acts2"><button data-campus aria-label="Campus screen">${I('tv')}</button><button data-tab="chats" aria-label="Chats">${I('chat')}${totalUnread() ? `<span class="dot num">${totalUnread()}</span>` : ''}</button></div></header>`;
  const tabs = `<nav class="mtab" aria-label="Sections">${NAV.map(([k, ic, label]) => `<button ${k === 'create' ? 'data-create' : `data-tab="${k}"`} aria-label="${label}" ${k !== 'create' && S.tab === k ? 'aria-current="page"' : ''}>${I(ic)}</button>`).join('')}</nav>`;
  return { top, tabs };
}

/* ---------- Home ---------- */
function postHead(p) {
  if (p.type === 'club') { const c = club(p.club); return `<div class="post-h"><span class="av sq" style="--c:${c.c}">${c.ab}</span><div><b>${E(c.name)}</b> <span class="meta">${p.ago}</span></div><span class="kind">Club event</span></div>`; }
  if (p.type === 'req') return `<div class="post-h"><span class="av" style="--c:${p.c}">${p.ab}</span><div><b>${E(p.by)}</b> <span class="meta">${E(p.grade)}, ${p.ago}</span></div><span class="kind">Request</span></div>`;
  return `<div class="post-h"><span class="av" style="--c:var(--ink);--ci:#fff">RL</span><div><b>Residence Life</b> <span class="meta">${p.ago}</span></div><span class="kind">${p.open ? 'Open to all' : 'REACH trip'}</span></div>`;
}
function postCard(p) {
  if (p.type === 'req') {
    const on = !!S.voted[p.id];
    return `<article class="post">${postHead(p)}<div class="req"><div class="q">${E(p.q)}</div>${p.why ? `<p>${E(p.why)}</p>` : ''}<div class="row"><span class="count${fx('vote', p.id)}"><b class="num">${votes(p)}</b>would go</span><button class="vote${fx('vote', p.id)}" data-vote="${p.id}" aria-pressed="${on}">${on ? "You'd go" : "I'd go"}</button></div>${p.status ? `<div class="status">${E(p.status)}</div>` : ''}</div></article>`;
  }
  const liked = !!S.liked[p.id], signed = !!S.signed[p.id];
  let foot;
  if (p.type === 'reach' && !p.open) {
    const filled = p.filled + (signed ? 1 : 0), left = p.spots - filled;
    foot = `<div class="spots"><b class="num">${left} of ${p.spots} spots left</b>. ${E(p.cost)}. Sign-up closes ${E(p.closes)}.<div class="bar${fx('signup', p.id)}"><i style="width:${Math.round(filled / p.spots * 100)}%"></i></div></div><div class="cta"><button class="btn ${signed ? 'done' : 'primary'}${fx('signup', p.id)}" data-signup="${p.id}">${signed ? I('check') + 'Signed up on REACH' : 'Sign up on REACH'}</button></div>`;
  } else {
    foot = `<div class="cta"><button class="btn ${signed ? 'done' : 'ghost'}${fx('signup', p.id)}" data-signup="${p.id}">${signed ? I('check') + 'Going' : "I'm going"}</button></div>`;
  }
  return `<article class="post">${postHead(p)}<div class="poster" style="--pc:${p.pc};${p.pi ? `--pi:${p.pi}` : ''}">${deco(p.deco)}<div class="big">${E(p.title)}</div><div class="when"><span class="where">${E(p.time)}<br>${E(p.where)}</span><span class="date"><small>${p.date.d}</small><b class="num">${p.date.n}</b></span></div></div><div class="acts"><button data-like="${p.id}" class="${liked ? 'liked' : ''}${fx('like', p.id)}" aria-pressed="${liked}" aria-label="Interested">${I('heart', liked ? 'fill' : '')}<span class="num">${p.likes + (liked ? 1 : 0)}</span></button><span class="spacer"></span><button data-share="${p.id}" aria-label="Share">${I('share')}</button></div><p class="caption"><b>${p.type === 'club' ? E(club(p.club).name) : 'Residence Life'}</b> ${E(p.caption)}</p>${foot}</article>`;
}
function nextCard() {
  const order = DAYS.map(d => d.k);
  const list = myClubs().slice().sort((a, b) => order.indexOf(a.day) - order.indexOf(b.day) || toMin(a) - toMin(b)).slice(0, 3);
  return `<section class="next-card" aria-label="Your next meetings"><h3>Your next meetings</h3>${list.map(c => { const d = DAYS.find(x => x.k === c.day); return `<button class="nm ${d.label ? 'today' : ''}" data-open="${c.id}"><span class="d"><small>${d.label || d.d}</small><b class="num">${d.n}</b></span><div><span class="n">${E(c.name)}</span><span class="w">${c.t}${c.am ? ' am' : ''}, ${E(c.place)}</span></div></button>`; }).join('')}</section>`;
}
function rail() {
  const sugg = CLUBS.filter(c => !c.mine).slice(0, 5);
  const reqs = allPosts().filter(p => p.type === 'req').sort((a, b) => votes(b) - votes(a)).slice(0, 3);
  return `<aside class="rail" aria-label="Suggestions"><div class="me-card"><span class="av">AV</span><div><b>Alejandro Valadez</b><span>SOCC President, Class of 2029</span></div></div>${nextCard()}<h2>Clubs to try</h2>${sugg.map(c => `<div class="sug"><span class="av" style="--c:${c.c}">${c.ab}</span><div><b>${E(c.name)}</b><span>${DAY_NAME[c.day]}s, ${c.t}</span></div><button class="linkbtn${fx('follow', c.id)}" data-follow="${c.id}" aria-pressed="${!!S.follow[c.id]}">${S.follow[c.id] ? 'Following' : 'Follow'}</button></div>`).join('')}<h2>Most-wanted requests</h2>${reqs.map(r => `<div class="top-req"><b class="num">${votes(r)}</b><span>${E(r.q)}</span></div>`).join('')}<p class="fine">A concept by Alejandro Valadez. Not an official IMSA service. Posts, counts, and chats are sample content. <a href="https://github.com/Alejandro-Valadez/imsa-connect">Source code</a></p></aside>`;
}
function home() {
  if (S.loading) return `<div class="home"><div class="feed"><div class="stories">${'<div class="story"><div class="sk" style="width:68px;height:68px;border-radius:50%"></div></div>'.repeat(6)}</div>${'<div class="post"><div class="sk" style="height:36px;width:50%;margin-bottom:12px"></div><div class="sk" style="aspect-ratio:5/4"></div></div>'.repeat(2)}</div><aside class="rail"><div class="sk" style="height:48px;margin-bottom:20px"></div><div class="sk" style="height:220px"></div></aside></div>`;
  const following = CLUBS.filter(c => S.follow[c.id]);
  const stories = `<div class="stories"><button class="story add" data-create><div class="ring"><span>+</span></div><b>Request</b></button><button class="story" data-filter="reach"><div class="ring"><span style="--c:var(--ink);color:#fff">RL</span></div><b>Res Life</b></button>${following.map(c => `<button class="story" data-open="${c.id}"><div class="ring ${unread(c.id) ? '' : 'seen'}"><span style="--c:${c.c}">${c.ab}</span></div><b>${E(c.name.split(' ')[0])}</b></button>`).join('')}</div>`;
  const tabs = [['all', 'For you'], ['reach', 'REACH trips'], ['club', 'Club events'], ['req', 'Requests']].map(([k, l]) => `<button data-filter="${k}" aria-pressed="${S.filter === k}">${l}</button>`).join('');
  const posts = allPosts().filter(p => S.filter === 'all' || p.type === S.filter || (S.filter === 'reach' && p.open)).filter(p => p.type !== 'club' || S.follow[p.club] || S.filter === 'club');
  return `<div class="home"><div class="feed">${stories}<div class="tabs" role="group" aria-label="Filter the feed">${tabs}</div><div class="posts">${posts.map(postCard).join('') || '<p class="empty">Nothing here yet.</p>'}</div></div>${rail()}</div>`;
}

/* ---------- Calendar ---------- */
function calendar() {
  const day = DAYS.find(d => d.k === S.day), q = S.q.toLowerCase();
  const list = CLUBS.filter(c => c.day === S.day && (S.scope === 'all' || S.follow[c.id]) && (!q || (c.name + c.topic + c.place).toLowerCase().includes(q))).sort((a, b) => toMin(a) - toMin(b));
  const rows = list.map(c => `<div class="meet"><div class="time num">${c.t}${c.am ? ' am' : ''}<small>to ${c.end}</small></div><span class="av" style="--c:${c.c}">${c.ab}</span><div><b>${E(c.name)}${c.mine ? '<span class="member">Member</span>' : ''}</b><div class="where">${E(c.place)}</div><div class="topic">${E(c.topic)}</div></div><button class="follow${fx('follow', c.id)}" data-follow="${c.id}" aria-pressed="${!!S.follow[c.id]}">${S.follow[c.id] ? 'Following' : 'Follow'}</button></div>`).join('');
  return `<div class="page"><div class="page-h"><div><h1>Club calendar</h1><p>Every club's meetings, with the room and the topic.</p></div></div><div class="days" role="group" aria-label="Day">${DAYS.map(d => `<button class="day" data-day="${d.k}" aria-pressed="${S.day === d.k}">${d.label || d.d}<b class="num">${d.n}</b></button>`).join('')}</div><div class="toolbar"><label class="search">${I('search')}<input data-q value="${E(S.q)}" placeholder="Search clubs, rooms, topics" aria-label="Search clubs"></label><div class="seg" role="group" aria-label="Which clubs"><button data-scope="all" aria-pressed="${S.scope === 'all'}">All clubs</button><button data-scope="following" aria-pressed="${S.scope === 'following'}">Following</button></div></div>${rows || `<p class="empty">No ${S.scope === 'following' ? 'followed ' : ''}clubs meet ${day.label ? 'today' : 'on ' + DAY_NAME[day.k]}.</p>`}</div>`;
}

/* ---------- Chats ---------- */
function chats() {
  const rows = myClubs().map(c => {
    const last = msgs(c.id).at(-1), u = unread(c.id);
    const text = last.note ? 'You sent an absence note' : `${last.me ? 'You' : E(last.who)}: ${E(last.text)}`;
    return `<button class="chat-row ${u ? 'unread' : ''}" data-open="${c.id}" aria-current="${S.chat === c.id}"><span class="av" style="--c:${c.c}">${c.ab}</span><span class="mid"><b>${E(c.name)}</b><span>${text}</span></span><span class="end">${u ? `<span class="dot num">${u}</span>` : ''}</span></button>`;
  }).join('');
  let pane = `<div class="dm-empty"><div><b>Your club chats</b>Pick a club to message its members.</div></div>`;
  if (S.chat) {
    const c = club(S.chat);
    const body = msgs(c.id).map(m => m.note ? `<div class="note ${m.fresh ? 'new' : ''}">You won't be at ${DAY_NAME[c.day]}'s meeting. The officers were notified.</div>` : `<div class="msg ${m.me ? 'me' : ''}${m.fresh ? ' new' : ''}"><span class="who">${m.me ? 'You' : E(m.who)}</span>${E(m.text)}</div>`).join('');
    pane = `<header class="convo-h"><button class="back" data-back aria-label="Back to chats">${I('back')}</button><span class="av" style="--c:${c.c}">${c.ab}</span><div><b>${E(c.name)}</b><small>${c.members} members${c.role ? `, you're ${c.role}` : ''}</small></div></header><div class="next-meet"><span>Next meeting: <b>${DAY_NAME[c.day]}, ${c.t}</b>, ${E(c.place)}</span><button class="btn small ghost" data-quick="0">Can't make it</button></div><div class="msgs" id="msgs">${body}</div><div class="quick">${QUICK.slice(1).map((q, i) => `<button data-quick="${i + 1}">${q}</button>`).join('')}</div><form class="composer" data-send><input name="m" autocomplete="off" placeholder="Message ${E(c.name)}" aria-label="Message ${E(c.name)}"><button type="submit">Send</button></form>`;
  }
  return `<div class="dm ${S.chat ? 'open' : ''}"><section class="dm-list" aria-label="Club chats"><h1>Chats</h1>${rows}</section><section class="dm-pane" aria-label="Conversation">${pane}</section></div>`;
}

/* ---------- Profile ---------- */
function me() {
  const b = S.bio, ed = S.editing, signedList = POSTS.filter(p => S.signed[p.id]);
  const field = (k, label, pills, wide) => `<div class="field ${wide ? 'wide' : ''}"><div class="lbl">${label}</div>${ed ? `<textarea name="${k}" rows="2">${E(b[k])}</textarea>` : pills ? `<div class="pills">${b[k].split(',').map(x => `<span>${E(x.trim())}</span>`).join('')}</div>` : `<div class="val">${E(b[k])}</div>`}</div>`;
  return `<div class="page"><div class="p-head"><div class="p-ring"><span>AV</span></div><div><div class="p-name"><h1>Alejandro Valadez</h1>${ed ? '' : '<button class="btn small ghost" data-edit>Edit bio</button>'}</div><div class="p-stats num"><span><b>${myClubs().length}</b> clubs</span><span><b>${Object.values(S.follow).filter(Boolean).length}</b> following</span><span><b>${signedList.length}</b> signed up</span></div><div class="p-bio">SOCC President, Class of 2029</div></div></div><form data-bio><div class="p-grid">${field('ask', 'Ask me about', true, true)}${field('looking', 'Looking for')}${field('fact', 'Proudest project')}<div class="field wide"><div class="lbl">Signed up</div>${signedList.length ? `<div class="pills">${signedList.map(p => `<span>${E(p.title)}, ${p.date.d} ${p.date.n}</span>`).join('')}</div>` : '<div class="val" style="font-weight:400;color:var(--soft)">Nothing yet. Sign up from the feed.</div>'}</div></div>${ed ? '<div class="cta"><button class="btn primary" type="submit">Save bio</button><button class="btn ghost" type="button" data-cancel>Cancel</button></div>' : ''}</form><h2 class="section-t">My clubs</h2><div class="club-grid">${myClubs().map(c => `<button class="club-tile" data-open="${c.id}"><span class="av" style="--c:${c.c}">${c.ab}</span>${E(c.name)}</button>`).join('')}</div></div>`;
}

/* ---------- Create modal ---------- */
function createModal() {
  const kinds = ['Trip off campus', 'On campus', 'Food', 'Sports', 'Other'];
  return `<div class="modal" data-modal><div class="sheet" role="dialog" aria-modal="true" aria-labelledby="ct"><div class="sheet-h"><h2 id="ct">Request an event</h2><button data-close aria-label="Close">${I('x')}</button></div><form class="form" data-request><p class="lede">Res Life sees every request. The ones with the most "I'd go" votes rise to the top.</p><label>What should we do?<input name="q" required maxlength="60" placeholder="Trampoline park trip"></label><div><div style="font-size:13px;font-weight:700;margin-bottom:6px">Type</div><div class="chips">${kinds.map((k, i) => `<button type="button" class="chip" data-kind="${E(k)}" aria-pressed="${i === 0}">${k}</button>`).join('')}</div></div><label>When works best<select name="when"><option>This weekend</option><option>Next weekend</option><option>After finals</option><option>Anytime</option></select></label><label>Why would people go?<textarea name="why" rows="3" maxlength="160" placeholder="It's 20 minutes away and nobody has been yet."></textarea><span class="hint">Your name and class year show on the request.</span></label><button class="btn primary" type="submit">Post request</button></form></div></div>`;
}

/* ---------- Campus screen ---------- */
let featureIdx = 0;
function campus() {
  const trips = POSTS.filter(p => p.type === 'reach'), f = trips[featureIdx % trips.length];
  const left = f.open ? null : f.spots - f.filled - (S.signed[f.id] ? 1 : 0);
  const big = POSTS.filter(p => p.type !== 'req' && p.id !== f.id).slice(0, 3);
  const tonight = CLUBS.filter(c => c.day === 'fri').sort((a, b) => toMin(a) - toMin(b));
  const reqs = allPosts().filter(p => p.type === 'req').sort((a, b) => votes(b) - votes(a));
  return `<div class="campus" role="region" aria-label="Campus screen"><button class="exit" data-exit-campus>Exit campus screen</button><header><h1>IMSA Connect</h1><div class="clock num" id="clock">${new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}<small>Friday, December 4</small></div></header><section class="feature" style="--pc:${f.pc}">${deco(f.deco)}<div class="kicker">${f.open ? 'Open to everyone' : 'REACH trip. Sign up in the app.'}</div><div class="big">${E(f.title)}</div><div class="row"><div class="facts">${f.date.d}, Dec ${f.date.n}<br>${E(f.time)}<br>${E(f.where)}</div>${left !== null ? `<div class="left"><b class="num">${left}</b>spots left</div>` : ''}</div></section><section class="side2"><h2>Coming up</h2>${big.map(p => `<div class="up"><div class="d"><small>${p.date.d}</small><b class="num">${p.date.n}</b></div><div><b class="t">${E(p.title)}</b><span>${E(p.time)}, ${E(p.where)}</span></div></div>`).join('')}<h2>Clubs meeting tonight</h2><div class="tonight">${tonight.map(c => `<div><b>${E(c.name)}</b>${c.t}, ${E(c.place)}</div>`).join('')}</div></section><footer><span>Students are asking for: ${reqs.map(r => `${E(r.q)} (${votes(r)} would go)`).join('   •   ')}   •   Post your own idea in IMSA Connect</span></footer></div>`;
}

/* ---------- Render ---------- */
const root = document.getElementById('root');
let lastView = '';
function render(opts = {}) {
  const prevY = scrollY, prevMsgs = document.getElementById('msgs')?.scrollTop;
  const views = { home, cal: calendar, chats, me };
  const { top, tabs } = mobileBars();
  const viewKey = S.tab + (S.loading ? '-load' : '');
  root.innerHTML = `<div class="concept">IMSA Connect is a <b>student concept</b>, not an official IMSA service. Everything shown is sample content.</div>${top}<div class="app">${sidebar()}<main class="main" id="main"><div class="${viewKey !== lastView ? 'enter' : ''}">${views[S.tab]()}</div></main></div>${tabs}${S.creating ? createModal() : ''}${S.campus ? campus() : ''}<div class="toast" id="toast" role="status" aria-live="polite"></div>`;
  lastView = viewKey; FX = null;
  if (opts.keep) scrollTo(0, prevY);
  const m = document.getElementById('msgs'); if (m) m.scrollTop = opts.keepMsgs ? prevMsgs : m.scrollHeight;
  document.title = S.campus ? 'Campus screen | IMSA Connect' : `${{ home: 'Home', cal: 'Club calendar', chats: 'Chats', me: 'Profile' }[S.tab]} | IMSA Connect`;
}
function closeModal() {
  const m = document.querySelector('.modal'); if (!m || m.classList.contains('closing')) return;
  const done = () => { S.creating = false; render({ keep: true }); };
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return done();
  m.classList.add('closing'); setTimeout(done, 160);
}
let tt;
function toast(text) { const t = document.getElementById('toast'); if (!t) return; t.innerHTML = I('check') + '<span>' + E(text) + '</span>'; t.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('show'), 1800); }
function go(tab) { S.tab = tab; S.editing = false; if (tab !== 'chats') S.chat = null; render(); scrollTo(0, 0); }
function openChat(id) {
  if (!club(id).mine) { S.tab = 'cal'; S.day = club(id).day; render(); return; }
  S.tab = 'chats'; S.chat = id; S.read[id] = true; save(); render();
}
function push(id, m) { (S.sent[id] ||= []).push(m); save(); m.fresh = true; render(); delete m.fresh; }

document.addEventListener('click', e => {
  const el = e.target.closest('button,[data-modal]'); if (!el) return;
  const d = el.dataset;
  if ('modal' in d && e.target === el) return closeModal();
  if ('close' in d) return closeModal();
  if ('create' in d) { const r = el.getBoundingClientRect(); S.creating = true; render({ keep: true }); const sh = document.querySelector('.sheet'), sr = sh.getBoundingClientRect(); sh.style.setProperty('--ox', `${r.left + r.width / 2 - sr.left}px`); sh.style.setProperty('--oy', `${r.top + r.height / 2 - sr.top}px`); document.querySelector('.form input')?.focus(); return; }
  if ('campus' in d) { S.campus = true; return render({ keep: true }); }
  if ('exitCampus' in d) { S.campus = false; return render({ keep: true }); }
  if (d.tab) return go(d.tab);
  if (d.filter) { S.filter = d.filter; if (S.tab !== 'home') return go('home'); return render({ keep: true }); }
  if (d.open) return openChat(d.open);
  if ('back' in d) { S.chat = null; return render(); }
  if (d.like) { S.liked[d.like] = !S.liked[d.like]; FX = S.liked[d.like] ? ['like', d.like] : null; save(); return render({ keep: true }); }
  if (d.share) return toast('Link copied');
  if (d.signup) {
    const p = POSTS.find(x => x.id === d.signup); S.signed[p.id] = !S.signed[p.id]; FX = S.signed[p.id] ? ['signup', p.id] : null; save(); render({ keep: true });
    return toast(S.signed[p.id] ? (p.type === 'reach' && !p.open ? `Signed up for ${p.title}` : `You're going to ${p.title}`) : 'Sign-up removed');
  }
  if (d.vote) { S.voted[d.vote] = !S.voted[d.vote]; FX = ['vote', d.vote]; save(); render({ keep: true }); return toast(S.voted[d.vote] ? 'Vote added' : 'Vote removed'); }
  if (d.day) { S.day = d.day; return render({ keep: true }); }
  if (d.scope) { S.scope = d.scope; return render({ keep: true }); }
  if (d.follow) { const c = club(d.follow); S.follow[c.id] = !S.follow[c.id]; FX = S.follow[c.id] ? ['follow', c.id] : null; save(); render({ keep: true }); return toast(S.follow[c.id] ? `Following ${c.name}` : `Unfollowed ${c.name}`); }
  if (d.quick !== undefined) {
    const i = Number(d.quick), c = club(S.chat);
    if (i === 0) { push(c.id, { note: true }); return toast('Absence note sent to the officers'); }
    return push(c.id, { me: true, text: QUICK[i] });
  }
  if (d.kind) { el.parentElement.querySelectorAll('[data-kind]').forEach(b => b.setAttribute('aria-pressed', b === el)); return; }
  if ('edit' in d) { S.editing = true; return render({ keep: true }); }
  if ('cancel' in d) { S.editing = false; return render({ keep: true }); }
});
document.addEventListener('input', e => {
  if ('q' in e.target.dataset) { S.q = e.target.value; const pos = e.target.selectionStart; render({ keep: true }); const i = document.querySelector('[data-q]'); i.focus(); i.setSelectionRange(pos, pos); }
});
document.addEventListener('submit', e => {
  e.preventDefault(); const f = e.target;
  if ('send' in f.dataset) { const t = f.m.value.trim(); if (!t) return; push(S.chat, { me: true, text: t }); document.querySelector('.composer input')?.focus(); }
  if ('request' in f.dataset) {
    const q = f.q.value.trim(); if (!q) return;
    const kind = f.querySelector('[data-kind][aria-pressed=true]')?.dataset.kind || 'Other';
    const r = { id: 'my' + Date.now(), type: 'req', by: 'Alejandro Valadez', ab: 'AV', c: '#D6DBFF', grade: 'Class of 2029', ago: 'Just now', q, why: `${kind}, ${f.when.value.toLowerCase()}.` + (f.why.value.trim() ? ` ${f.why.value.trim()}` : ''), votes: 0, status: 'Sent to Residence Life' };
    S.myReqs.unshift(r); S.voted[r.id] = true; FX = ['vote', r.id]; S.creating = false; S.filter = 'all'; save(); go("home"); FX = null; toast("Request posted");
  }
  if ('bio' in f.dataset) { for (const k of ['ask', 'looking', 'fact']) if (f[k]) S.bio[k] = f[k].value.trim() || DEFAULT_BIO[k]; S.editing = false; save(); render({ keep: true }); toast('Bio saved'); }
});
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  if (S.creating) closeModal(); else if (S.campus) { S.campus = false; render({ keep: true }); }
});
setInterval(() => { if (S.campus && !document.body.classList.contains('demoing-hold')) { featureIdx++; render({ keep: true }); } }, 8000);

/* ---------- Auto demo and notes slide ---------- */
const sleep = ms => new Promise(r => setTimeout(r, ms));
let demoRun = 0;
const visible = sel => [...document.querySelectorAll(sel)].find(el => el.offsetParent !== null || getComputedStyle(el).position === 'fixed');
function overlay(id, cls) { let el = document.getElementById(id); if (!el) { el = document.createElement('div'); el.id = id; el.className = cls; document.body.append(el); } return el; }
function caption(text, i, n) { const el = overlay('demo-cap', 'demo-cap'); el.innerHTML = `<span class="step num">${i} of ${n}</span><p>${text}</p><button data-demo-stop>Stop demo</button>`; el.classList.add('show'); }
async function tap(sel, run) {
  const el = visible(sel); if (!el || run !== demoRun) return;
  const r0 = el.getBoundingClientRect();
  if (r0.top < 80 || r0.bottom > innerHeight - 120) { el.scrollIntoView({ block: 'center', behavior: 'smooth' }); await sleep(550); }
  const r = el.getBoundingClientRect(), fx = overlay('tapfx', 'tapfx');
  fx.style.left = r.left + r.width / 2 + 'px'; fx.style.top = r.top + r.height / 2 + 'px';
  fx.classList.remove('go'); void fx.offsetWidth; fx.classList.add('go');
  await sleep(420); if (run !== demoRun) return; el.click(); await sleep(320);
}
async function type(sel, text, run) { const el = visible(sel); if (!el) return; el.focus(); el.value = ''; for (const ch of text) { if (run !== demoRun) return; el.value += ch; await sleep(40); } }
async function scrollToEl(sel) { visible(sel)?.scrollIntoView({ block: 'center', behavior: 'smooth' }); await sleep(900); }
const STEPS = [
  ['IMSA Connect puts Res Life events, every club, and your group chats in one place.', async () => { closeNotes(); Object.assign(S, fresh(), { tab: 'home', chat: null, filter: 'all', day: 'fri', scope: 'all', q: '', creating: false, campus: false, loading: false }); save(); render(); scrollTo(0, 0); }, 3200],
  ['Stories are the clubs you follow. Residence Life trips lead the feed.', async () => {}, 2600],
  ['REACH trips show the spots left. One click signs you up.', async r => { await tap('[data-signup="bowl"]', r); }, 2600],
  ['Further down: club events and student requests.', async () => { await scrollToEl('[data-vote="tramp"]'); }, 1500],
  ['"I\'d go" shows Res Life which ideas students actually want.', async r => { await tap('[data-vote="tramp"]', r); }, 2400],
  ['Anyone can request an event.', async r => {
    await tap('[data-create]', r); await type('input[name=q]', 'Six Flags trip in spring', r);
    await tap('[data-kind="Trip off campus"]', r); await type('textarea[name=why]', 'Season opener weekend. Half the class has never been.', r);
    await tap('.form button[type=submit]', r); }, 2800],
  ['The club calendar lists every club\'s meetings, not just yours.', async r => { await tap('[data-tab="cal"]', r); }, 2800],
  ['Pick a day, see the room and topic, and follow a club to try it.', async r => { await tap('[data-day="tue"]', r); await tap('.meet [data-follow="invest"]', r); }, 2600],
  ['Every club you are in has a group chat.', async r => { await tap('[data-tab="chats"]', r); await tap('.chat-row[data-open="socc"]', r); }, 2400],
  ['Can\'t make a meeting? One click tells the officers.', async r => { await tap('.next-meet [data-quick="0"]', r); }, 2600],
  ['Or message the group.', async r => { await type('.composer input', 'Bringing the order sheet to the meeting', r); await tap('.composer button', r); }, 2200],
  ['Your profile holds a structured bio and everything you signed up for.', async r => { await tap('[data-tab="me"]', r); }, 3200],
  ['Campus screens show the same events as a lobby display, including what students are requesting.', async r => { await tap('[data-campus]', r); }, 7000]
];
async function playDemo() {
  const run = ++demoRun; document.body.classList.add('demoing');
  for (let i = 0; i < STEPS.length; i++) {
    if (run !== demoRun) return;
    const [text, act, wait] = STEPS[i]; caption(text, i + 1, STEPS.length); await act(run); await sleep(wait);
  }
  if (run !== demoRun) return;
  stopDemo(); S.campus = false; S.tab = 'home'; S.chat = null; render(); scrollTo(0, 0); openNotes();
}
function stopDemo() { demoRun++; document.body.classList.remove('demoing'); document.getElementById('demo-cap')?.classList.remove('show'); }
const AGENDA = [
  ['The app', 'What did they like? What felt confusing?'],
  ['Bio', 'Which fields should every student bio have?'],
  ['Ideas', 'Ideas to add'],
  ['Timeline', 'Deadlines and the first milestone'],
  ['Logistics', 'Who does what, and when is the next meeting?']
];
function openNotes() {
  const saved = store.get('notes', {}), el = overlay('notes', 'notes-slide');
  el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Meeting notes');
  el.innerHTML = `<div class="notes-inner"><header><div><h1>Notes</h1><p>S&amp;E meeting, Friday, December 4</p></div><div class="notes-actions"><button data-copy-notes class="btn ghost small">Copy notes</button><button data-replay class="btn ghost small">Replay demo</button><button data-close-notes class="btn primary small">Back to the app</button></div></header><ol>${AGENDA.map(([h, q], i) => `<li><h2>${h}</h2><textarea data-note="${i}" rows="3" placeholder="${q}" aria-label="${h} notes">${E(saved[i] || '')}</textarea></li>`).join('')}</ol></div>`;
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
    const n = store.get('notes', {}), text = 'S&E meeting notes, Dec 4\n\n' + AGENDA.map(([h], i) => `${i + 1}. ${h}\n${n[i] || ''}`).join('\n\n');
    navigator.clipboard?.writeText(text).then(() => { b.textContent = 'Copied'; }, () => { b.textContent = 'Copy failed'; });
  }
});
document.addEventListener('input', e => { if (e.target.dataset.note !== undefined) { const n = store.get('notes', {}); n[e.target.dataset.note] = e.target.value; store.set('notes', n); } });

render();
setTimeout(() => { S.loading = false; render(); if (qs.get('demo') === 'autoplay') setTimeout(playDemo, 500); if (qs.get('notes')) openNotes(); }, 350);
})();
