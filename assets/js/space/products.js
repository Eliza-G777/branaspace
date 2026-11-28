/* BranaSpace products: their names, colours and short descriptions, and whether each one is switched on.
   An admin switches products on, to "preview" (its page only, marked as coming) or off in Admin → Products.
   The switches are saved in the database and kept in this browser, so the menus are right at once, even offline.
   Hiding a menu link is only for convenience: the database and the server check every request on their own. */
(() => {
const P = STEM.PRODUCTS = [
  { id: 'studio',     name: 'Brana Studio',     short: 'Studio',     am: 'ብራና ስቱዲዮ',   color: '#1b3a8c', line: 'Virtual labs, coding and AI tools for hands-on STEM learning.' },
  { id: 'tutors',     name: 'Brana Tutors',     short: 'Tutors',     am: 'ብራና አስጠኚዎች', color: '#15803d', line: 'Find a checked tutor for lessons at home or online.' },
  { id: 'projects',   name: 'Brana Projects',   short: 'Projects',   am: 'ብራና ፕሮጀክቶች', color: '#c2410c', line: 'Build, document and show the things you make.' },
  { id: 'academy',    name: 'Brana Academy',    short: 'Academy',    am: 'ብራና አካዳሚ',   color: '#6d28d9', line: 'Your school’s classes, courses and exams in one place.' },
  { id: 'challenges', name: 'Brana Challenges', short: 'Challenges', am: 'ብራና ውድድሮች',  color: '#be123c', line: 'Solve problems, earn badges and compete.' },
  { id: 'community',  name: 'Brana Community',  short: 'Community',  am: 'ብራና ማኅበረሰብ', color: '#0e7490', line: 'Clubs, stories and learning together, safely.' }
];
const DEF = STEM.DEFAULT_PRODUCT_SWITCHES = { studio: 'on', tutors: 'preview', projects: 'on', academy: 'on', challenges: 'on', community: 'on' };
const KEY = 'branaProducts';
const clean = v => { const o = { ...DEF }; if (v && typeof v === 'object') P.forEach(p => { if (['on', 'preview', 'off'].includes(v[p.id])) o[p.id] = v[p.id]; }); if (o.studio === 'off') o.studio = 'on'; return o; };
let SW = { ...DEF };
try { SW = clean(JSON.parse(localStorage.getItem(KEY) || 'null')); } catch (e) {}

// Which product a page belongs to, so the right menu item is marked
const OWN = [
  ['studio', r => r === 'studio' || r === 'library' || r === 'code' || r === 'ai' || r === 'reports' || r.startsWith('report-') || STEM.state.subjects.some(s => s.id === r) || STEM.state.labs.some(l => l.id === r)],
  ['tutors', r => r === 'tutors' || r.startsWith('tutors/')],
  ['projects', r => r === 'projects' || r.startsWith('projects/') || r === 'profile' || r.startsWith('project-') || r.startsWith('u-')],
  ['academy', r => r === 'academy' || r.startsWith('academy/') || r === 'classes' || r.startsWith('class-') || r === 'learn' || /^(course|lesson|assignment|exam|results|edit)-/.test(r) || r === 'exams' || r === 'students' || r.startsWith('student-')],
  ['challenges', r => r === 'challenges' || r.startsWith('challenges/')],
  ['community', r => r === 'community' || r.startsWith('community/') || r === 'blog' || r === 'about' || r === 'club' || r === 'write' || /^(post|blog|write)-/.test(r)]
];

STEM.products = {
  list: () => P,
  get: id => P.find(p => p.id === id),
  state: id => SW[id] || 'off',
  isOn: id => SW[id] === 'on',
  visible: () => P.filter(p => SW[p.id] !== 'off'),
  switches: () => ({ ...SW }),
  of: r => { for (const [id, f] of OWN) { try { if (f(r)) return id; } catch (e) {} } return ''; },
  name: id => { const p = P.find(x => x.id === id); return p ? (STEM.i18n && STEM.i18n.lang === 'am' ? p.am : p.name) : ''; },
  apply(v) { SW = clean(v); try { localStorage.setItem(KEY, JSON.stringify(SW)); } catch (e) {} },
  async load() {
    try { const v = await Promise.race([STEM.store.getProducts(), new Promise((_, r) => setTimeout(() => r(new Error('timeout')), 8000))]); if (v) STEM.products.apply(v); }
    catch (e) { /* keep the saved copy */ }
  }
};

// Load the switches together with the subjects and labs
const ui = STEM.ui, base = ui.loadSiteData.bind(ui);
ui.loadSiteData = async (...a) => { await Promise.all([base(...a), STEM.products.load()]); };
})();
