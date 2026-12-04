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

