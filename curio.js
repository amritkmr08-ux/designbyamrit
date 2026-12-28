/* Curio: Amrit's mascot agent, on every page of the site.
   It floats in the empty margin beside the section being read, answers from the page's own words when asked,
   and shows where each answer came from. Its discipline: it may cross the text while flying, but once it stops
   it rests on nothing. No AI and no network: every answer below is written out here. */
(function(){
'use strict';
if (window.__curio) return; window.__curio = true;
var d = document, w = window;
/* The home page has its own script of questions below. Every other page is read as it is: its headings become the places, and Curio answers in Amrit's own sentences. */
var HOME = !!d.querySelector('main#work section.hv');
var reduce = !!(w.matchMedia && w.matchMedia('(prefers-reduced-motion: reduce)').matches);
var coarse = !!(w.matchMedia && w.matchMedia('(pointer: coarse)').matches);
var IMG = 'data:image/webp;base64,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';
var FULL = 'Hi, I am Curio, Amrit\u2019s personal agent. I will help you walk through this portfolio.';
var SHORT = 'Hi, I\u2019m Curio. Ask me';
var TREE_TIP = 'Some gems are hiding in this tree. ' + (coarse ? 'Tap' : 'Click') + ' it and see what flies out.';

/* ---------- where things are on the page ---------- */
var SEC = {
  'top':           { box: '#lh',            head: '#lh .lh-h',          name: '' },
  'tree':          { box: '.hv-art',        head: '.hv-art img',        name: 'tree' },
  'work':          { box: '.hv-work',       head: '.hv-work h3',        name: 'work' },
  'writing':       { box: '.hv-writing',    head: '.hv-writing h3',     name: 'writing' },
  'talks':         { box: '.hv-talks',      head: '.hv-talks h3',       name: 'talks' },
  'side projects': { box: '.hv-side',       head: '.hv-side h3',        name: 'side projects' },
  'film':          { box: '.lh-band',       head: '.lh-band .lh-vw',    name: 'the film' },
  'essays':        { box: '#writing',       head: '#writing .blog-head', name: 'writing' },
  'curiocast':     { box: '#curiocast',     head: '#curiocast .cc-head', name: 'curiocast' },
  'contact':       { box: '#rf2',           head: '#rf2 .rf2-t',        name: 'contact' }
};
var ORDER = ['top', 'tree', 'work', 'writing', 'talks', 'side projects', 'film', 'essays', 'curiocast', 'contact'];

/* ---------- what Curio can say. Facts are the pages' own; the third-person wording is Curio's ---------- */
var STEPS = {
  'top': [
    { ask: 'Should I introduce Amrit?', say: 'Amrit Kumar is a Senior UX Designer at Sirion, and was at Airtel before. He has 13 years in design, the last 3 on AI.', mark: 'a Senior UX Designer at Sirion. Ex Airtel. 13 years in design, the last 3 on AI.' },
    { ask: 'Should I tell you what he is looking for?', say: 'Amrit is available for Lead and Staff roles.', mark: 'Available for Lead and Staff roles' },
    { ask: 'Should I list where he has worked?', say: 'Here is where Amrit has worked:', exp: true, from: 'Work page' },
    { ask: 'Should I show you the work?', say: 'Here is the work.', scrollTo: 'work' }
  ],
  'tree': [
    { ask: 'Should I tell you about this tree?', dyn: 'tree' }
  ],
  'work': [
    { ask: 'Should I explain the work?', say: 'Amrit is a Senior UX Designer at Sirion, where legal teams at companies like IBM and Vodafone manage 7M+ contracts. He designs how they check AI answers before they act on them.', mark: 'I design how they check AI answers before they act on them.' },
    { ask: 'Should I show what that work changed?', say: 'The AI contract review Amrit designed took month-four retention from 5% to 23%.', mark: 'The AI contract review I designed took month-four retention from 5% to 23%.' },
    { ask: 'Should I tell you what he did before Sirion?', say: 'At Airtel Thanks, Amrit redesigned help and support, used by 3M+ people a day. Calls dropped 9%.', mark: 'Before that, at Airtel Thanks, I redesigned help and support, used by 3M+ people a day. Calls dropped 9%.' },
    { ask: 'Should I take you to the projects?', say: 'Opening the Work page.', link: 'See the projects', go: 'work.html' }
  ],
  'writing': [
    { ask: 'Should I explain what Amrit writes about?', say: 'Designing for AI: when an AI should speak, and what the screen should show when AI does the work. The essays are on Medium and Curiofinds.', mark: 'when an AI should speak, and what the screen should show when AI does the work' },
    { ask: 'Should I take you to the latest essays?', say: 'Here are the latest three.', scrollTo: 'essays' }
  ],
  'talks': [
    { ask: 'Should I tell you about Amrit\u2019s talk?', say: 'Amrit\u2019s concept for AI-assisted contract redlining was picked for a Lightning Talk at UX India 2023 in Bengaluru.', mark: 'My concept for AI-assisted contract redlining was picked for a Lightning Talk at UX India 2023 in Bengaluru.' },
    { ask: 'Should I tell you what the concept did?', say: 'It pointed reviewers to the risky parts of a contract, suggested fixes, and drafted replacement clauses. The initial concept and the talk were Amrit\u2019s; he did not work on the version that later shipped.', from: 'About page' },
    { ask: 'Should I take you to the concept video?', say: 'Opening the About page at the video.', link: 'Watch the concept video', go: 'about.html#talk' },
    { ask: 'Should I tell you about Curiocast?', say: 'Curiocast is a short podcast on design and AI that Amrit makes, in English and Hinglish.', mark: 'I also make Curiocast, a short podcast on design and AI, in English and Hinglish.' },
    { ask: 'Should I take you to the episodes?', say: 'Here are the episodes.', scrollTo: 'curiocast' }
  ],
  'side projects': [
    { ask: 'Should I explain Curiofinds?', say: 'Curiofinds puts good ideas about design, product and AI on one wall, each linked to its source. Amrit designed it and built it with Claude and ChatGPT.', mark: 'Curiofinds puts good ideas about design, product and AI on one wall, each linked to its source' },
    { ask: 'Should I tell you how Curiofinds works?', say: 'It is a discovery feed for designers and product people. AI turns good articles into short idea cards, and code checks each card against its article before it goes live.', from: 'Curiofinds page' },
    { ask: 'Should I tell you about Zhero Denim?', say: 'Zhero Denim was a bag brand Amrit started with his co-founders from NIFT: unisex bags in denim and leather, handcrafted in India.', mark: 'I co-founded Zhero Denim, a bag brand.', from: 'Zhero page' },
    { ask: 'Should I take you to the Curiofinds story?', say: 'Opening the Curiofinds story.', link: 'Curiofinds story', go: 'curiofinds-story.html' }
  ],
  'film': [
    { ask: 'Should I explain this picture?', say: 'It shows one company, 40,000 contracts, and the layers of data inside them. AI can now connect meaning within the scattered pieces.', mark: 'One company, 40,000 contracts, and the layers of data inside them.' },
    { ask: 'Should I play the short film about it?', say: 'Playing the film.', act: 'film' }
  ],
  'essays': [
    { ask: 'Should I tell you what these essays are about?', say: 'Amrit writes about designing for AI: when an AI should speak, and what the screen should show when AI does the work.' },
    { ask: 'Should I open the newest one?', say: 'Opening it in a new tab.', act: 'essay' }
  ],
  'curiocast': [
    { ask: 'Should I tell you about Curiocast?', say: 'A short podcast on Curiofinds, Amrit\u2019s side project: one idea about design, product or AI per episode, in English and Hinglish, 4 to 10 minutes each.', mark: 'one idea about design, product or AI per episode, in English and Hinglish, 4 to 10 minutes each' },
    { ask: 'Should I play the first episode?', say: 'Playing the first episode.', act: 'episode' }
  ],
  'contact': [
    { ask: 'Should I show you how to reach Amrit?', say: 'His email and phone number are right here.', contact: true },
    { ask: 'Should I open his r\u00e9sum\u00e9?', say: 'Opening the r\u00e9sum\u00e9 in a new tab.', link: 'R\u00e9sum\u00e9', act: 'resume' }
  ]
};
/* More to ask at each place. Under "Something else" the first option changes with where Curio is, and moves on once it has been asked. */
var MORE = {
  'top': [
    { q: 'How did Amrit get into product design?', say: 'Amrit came to product through graphic design, fashion, and a denim label he co-founded.', from: 'About page' },
    { q: 'How does he work?', say: 'He sits with the people doing the work and writes down what he thinks is true before he draws anything. Then he builds a working prototype in HTML, so people react to the real thing instead of a picture of it.', from: 'About page' },
    { q: 'Where is he based?', say: 'Noida, India.', from: 'About page' }
  ],
  'work': [
    { q: 'What is Sirion?', say: 'Sirion is a contract platform that manages 7M+ contracts worth nearly $800B for companies like IBM and Vodafone, in 70+ countries.', from: 'Work page' },
    { q: 'Which projects can I read about?', say: 'Search, Auto Extraction and Reach from Sirion, then Sensitivity, Lineage and Curiofinds.', from: 'Work page' },
    { q: 'What did he do at Airtel?', say: 'Airtel Thanks had over 96 million users by 2021. Amrit redesigned help and support around what people were most likely calling about, instead of a menu. Call volume went down 9% and daily engagement went up 15%.', from: 'Work page' },
    { q: 'Has his work won anything?', say: 'Yes. Best AI-Driven Design Concept, at Sirion, 2024.', from: 'Work page' }
  ],
  'writing': [
    { q: 'What is the newest essay?', dyn: 'essay' },
    { q: 'Where does he publish?', say: 'The essays are on Medium and Curiofinds.', mark: 'The essays are on Medium and Curiofinds.' },
    { q: 'Is there a longer piece on this?', say: 'Yes. Sensitivity looks at how an AI agent could decide when a finding deserves a person\u2019s attention, and when it should stay quiet.', from: 'Sensitivity page' }
  ],
  'talks': [
    { q: 'Where was the talk?', say: 'At UX India 2023, in Bengaluru. It was a Lightning Talk.', mark: 'Lightning Talk at UX India 2023' },
    { q: 'Did the idea ship?', say: 'A version later shipped in Sirion as Auto Redline. The initial concept and the talk were Amrit\u2019s; he did not work on the version that shipped.', from: 'About page' },
    { q: 'Is there a video of it?', say: 'Yes. The concept video is on the About page.', link: 'Watch the concept video' }
  ],
  'side projects': [
    { q: 'Who is Curiofinds for?', say: 'Designers and product people. It is a discovery feed.', from: 'Curiofinds page' },
    { q: 'How does Curiofinds keep its cards true?', say: 'No exact quote from the source, no card. And every number in a card must appear in that quote.', from: 'Curiofinds page' },
    { q: 'What does the name Zhero mean?', say: 'Zhero = Zhe + Hero. Zhe is neither he nor she.', from: 'Zhero page' },
    { q: 'What happened to Zhero Denim?', say: 'It didn\u2019t survive. Amrit says it taught him how to manage people, run a production pipeline and work across very different teams.', from: 'Zhero page' }
  ],
  'film': [
    { q: 'What questions does the film ask?', say: 'Did it find every piece of data that matters? Can I see the exact words a person wrote? Is this information still true today? If I accept it, what else changes? Does it need me now, or can it wait?', from: 'film' },
    { q: 'Where do those questions lead?', say: 'The film names them Search, Proof, Lineage, Reach and Sensitivity. The Work page has the projects behind them.' }
  ],
  'curiocast': [
    { q: 'Which episodes are here?', dyn: 'episodes' },
    { q: 'Which languages is it in?', say: 'English and Hinglish. The two buttons beside the title switch between them.' },
    { q: 'Where are all the episodes?', say: 'On Curiofinds. Opening it in a new tab.', open: '#curiocast a.cc-all' }
  ],
  'contact': [
    { q: 'Where is he based?', say: 'Noida, India.', from: 'About page' },
    { q: 'Where else can I find him?', dyn: 'elsewhere' },
    { q: 'What is he looking for?', say: 'Lead and Staff roles.', from: 'top of this page' }
  ],
  'tree': [
    { q: 'How many birds have I set free?', dyn: 'birds', when: 'flown' },
    { q: 'Who drew the tree?', say: 'Amrit did. It is his own ink drawing, and the drawings on this page are by hand.' },
    { q: 'What happens if I click it?', say: 'Birds fly out. The line under the tree counts how many you have set free.', when: 'unflown' }
  ]
};
var EXP = [
  ['Sirion.ai', 'Senior UX Designer', '2021\u2013now'],
  ['Bharti Airtel', 'UX Designer', '2019\u20132021'],
  ['Think Matra', 'UI/UX Designer', '2019'],
  ['Great Place to Study', 'Senior Creative UI Designer', '2018\u20132019'],
  ['Zhero Denim', 'Co-founder and Creative Director', '2017\u20132018'],
  ['Lee Cooper', 'Graphic and Product Designer', '2013\u20132017']
];

if (!HOME) { SEC = {}; ORDER = []; STEPS = {}; MORE = {}; }
else {
  /* Curio leads: where a place has nothing more to say, it offers the next one */
  var NEXTNAME = { work: 'his work', essays: 'his writing', curiocast: 'Curiocast', contact: 'how to reach him' };
  ['tree', 'film', 'essays', 'curiocast'].forEach(function (k) { var nx = ORDER[ORDER.indexOf(k) + 1]; if (nx && NEXTNAME[nx]) STEPS[k].push({ ask: 'Next is ' + NEXTNAME[nx] + '. Should I take you there?', jumpTo: nx }); });
}

/* ---------- state ---------- */
var vw0 = w.innerWidth || 1440, vh0 = w.innerHeight || 900;
var S = { x: Math.max(16, vw0 - 470), y: Math.max(84, vh0 - 230), layout: 'side', side: 'right', home: 'right', crossing: false, homeY: vh0 - 230,
  open: false, typed: '', full: '', ask: null, phase: 'idle', topic: 'intro', dragging: false, flying: false, small: false,
  ctx: null, pinned: false, auto: false, cw: 300, away: false, nudge: false, cta: null, think: false, lift: 0, fly: 1400, hint: false, hintText: 'Ask me', beside: false, keepCtx: null, prog: {}, declined: {}, note: '' };
var T = {}, hov = { k: false, c: false }, drag = null, jumping = false, idleFrom = Date.now(), treeSaid = false, introSaid = false, hinted = {};
var hlRange = null, hlMore = [], boxesCache = null, mounted = false, retried = false;
/* Curio's manners. It waits until the visitor has settled, drifts over, thinks for a moment, then offers one thing for the place they are at.
   An offer nobody takes dissolves by itself, and Curio stays quiet until the visitor scrolls to a place it has not spoken at yet.
   offered: places it has spoken at. nudged: places where the visitor closed it. ignored: offers closed with the x, in a row */
var hold = false, openY = 0, glare = null;
/* coming back. left: places the visitor has gone away from since Curio last spoke there. spokeAt: when that was. lastEnd: when Curio last stopped talking, anywhere */
var left = {}, spokeAt = {}, lastPlace = null, lastEnd = 0, BACK_MS = 12000, GAP_MS = 5000;
var offered = {}, nudged = {}, ignored = 0, introAt = 0, lastCov = false, ledUntil = 0, hurry = false, thinkFrom = 0, lastLook = 0;
var SETTLE = 1000, FLY = 1400, FAST = 900, THINK_AT = 2500, THINK = 1700, STAY_HELLO = 12000, STAY_TIP = 8000, STAY_ANSWER = 25000;

/* ---------- DOM ---------- */
function el(tag, cls, text) { var e = d.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
var root = el('div'); root.id = 'curio-root'; root.setAttribute('data-curio', '');
var probe = el('i', 'curio-probe'); root.appendChild(probe);
var hlLayer = el('div', 'curio-hls'); hlLayer.setAttribute('aria-hidden', 'true'); root.appendChild(hlLayer);
var card = el('div', 'curio-card'); card.hidden = true;
card.appendChild(el('div', 'curio-glow'));
var panel = el('div', 'curio-panel'); card.appendChild(panel);
var headRow = el('div', 'curio-head'); panel.appendChild(headRow);
var whereEl = el('span', 'curio-name', 'Curio'); var whereSub = el('span', 'curio-where'); whereEl.appendChild(whereSub); headRow.appendChild(whereEl);
var closeBtn = el('button', 'curio-x'); closeBtn.type = 'button'; closeBtn.setAttribute('aria-label', 'Close Curio\u2019s card');
closeBtn.innerHTML = '<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" fill="none"></path></svg>';
headRow.appendChild(closeBtn);
var scrollEl = el('div', 'curio-scroll'); panel.appendChild(scrollEl);
var textP = el('p', 'curio-text'); var textSpan = el('span'); textSpan.setAttribute('aria-hidden', 'true'); var caret = el('span', 'curio-caret'); caret.setAttribute('aria-hidden', 'true');
var srSpan = el('span', 'curio-sr'); srSpan.setAttribute('role', 'status'); srSpan.setAttribute('aria-live', 'polite');
textP.appendChild(textSpan); textP.appendChild(caret); textP.appendChild(srSpan); scrollEl.appendChild(textP);
var noteP = el('p', 'curio-note'); scrollEl.appendChild(noteP);
var expEl = el('div', 'curio-exp');
EXP.forEach(function (j) { var r = el('div', 'curio-job'); var a = el('span'); a.appendChild(el('b', null, j[0])); a.appendChild(el('i', null, j[1])); r.appendChild(a); r.appendChild(el('em', null, j[2])); expEl.appendChild(r); });
scrollEl.appendChild(expEl);
var ctaA = el('a', 'curio-cta'), ctaT = el('span'), ctaI = el('span', null, '\u2192'); ctaI.setAttribute('aria-hidden', 'true'); ctaA.appendChild(ctaT); ctaA.appendChild(ctaI); scrollEl.appendChild(ctaA);
var askP = el('p', 'curio-ask'); scrollEl.appendChild(askP);
var offer = el('div', 'curio-offer'); var okBtn = el('button', 'curio-ok', 'OK'); okBtn.type = 'button'; var noBtn = el('button', 'curio-no', 'Not now'); noBtn.type = 'button';
var moreBtn = el('button', 'curio-no curio-more', 'Something else'); moreBtn.type = 'button';
offer.appendChild(okBtn); offer.appendChild(noBtn); offer.appendChild(moreBtn); panel.appendChild(offer);
var rowsWrap = el('div', 'curio-rowswrap'); var rowsEl = el('div', 'curio-rows'); rowsWrap.appendChild(rowsEl);
var foot = el('div', 'curio-foot'); var browseBtn = el('button', 'curio-no curio-browse', 'Just browse'); browseBtn.type = 'button';
var turnBtn = el('button', 'curio-no curio-turn', 'More questions'); turnBtn.type = 'button';
foot.appendChild(browseBtn); foot.appendChild(turnBtn); rowsWrap.appendChild(foot); panel.appendChild(rowsWrap);
root.appendChild(card);
var btn = el('button', 'curio-btn'); btn.type = 'button'; btn.setAttribute('aria-label', 'Curio, Amrit\u2019s agent. Press to ask it about this page.'); btn.setAttribute('aria-expanded', 'false');
var hintEl = el('span', 'curio-hint'); hintEl.setAttribute('aria-hidden', 'true'); btn.appendChild(hintEl);
var bob = el('span', 'curio-body curio-bob'); var ball = el('span', 'curio-ball'); ball.setAttribute('aria-hidden', 'true'); var img = el('img'); img.alt = ''; img.draggable = false; img.src = IMG; bob.appendChild(img); bob.appendChild(ball);
/* the small shadow on the ground: it stays put while Curio floats above it */
var shade = el('span', 'curio-shade'); shade.setAttribute('aria-hidden', 'true'); btn.appendChild(shade); btn.appendChild(bob);
root.appendChild(btn);

/* ---------- geometry. The page is drawn at 90% on wide screens, so positions are measured, never assumed ---------- */
var cal = { ox: 0, oy: 0, k: 1 };
var vpEl = el('i'); vpEl.setAttribute('data-curio', ''); vpEl.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;pointer-events:none';
function VW() { var r = vpEl.getBoundingClientRect(); return r.left > 200 ? r.left : w.innerWidth; }
function VH() { var r = vpEl.getBoundingClientRect(); return r.top > 200 ? r.top : w.innerHeight; }
function calibrate() {
  /* some pages are drawn at 90% without saying so in a variable: measure it, so Curio is the same size everywhere */
  if (!HOME) { var z = parseFloat(w.getComputedStyle(d.documentElement).zoom) || 1, want = (z > 0.2 && z < 5 && Math.abs(z - 1) > 0.001) ? String(Math.round(1e5 / z) / 1e5) : ''; if (root.style.zoom !== want) root.style.zoom = want; }
  var r0 = root.getBoundingClientRect(), r1 = probe.getBoundingClientRect();
  var k = (r1.left - r0.left) / 1000; cal = { ox: r0.left, oy: r0.top, k: (k > 0.2 && k < 5) ? k : 1 };
}
function px(v, axis) { return ((v - (axis === 'y' ? cal.oy : cal.ox)) / cal.k) + 'px'; }
function rectOf(sel) { var e = typeof sel === 'string' ? d.querySelector(sel) : sel; return e ? e.getBoundingClientRect() : null; }
function boxRect(key) {
  var sc = SEC[key]; if (!sc) return null;
  if (sc.box) return rectOf(sc.box);
  var a = sc.el.getBoundingClientRect(); if (!a.width && !a.height) return null;
  var b = sc.next ? sc.next.getBoundingClientRect() : null;
  var bottom = Math.max(a.bottom, (b && (b.width || b.height)) ? b.top - 1 : a.bottom + 1600);
  return { left: a.left, right: a.right, top: a.top, bottom: bottom, width: a.width, height: bottom - a.top };
}
function headRect(key) { var sc = SEC[key]; if (!sc) return null; return sc.head ? rectOf(sc.head) : sc.el.getBoundingClientRect(); }
function boxEl(key) { var sc = SEC[key]; return sc && sc.box ? d.querySelector(sc.box) : null; }
function secEl(key) { var sc = SEC[key]; if (!sc) return null; return sc.box ? d.querySelector(sc.box) : sc.el; }
var AUTO = { col: null, desc: '' };
function colRect() {
  if (HOME) return rectOf('main#work section.hv');
  if (!AUTO.col) return null;
  /* the page's text column, kept as distances from the left of the page so one rail serves the whole page */
  var base = d.documentElement.getBoundingClientRect().left;
  return { left: base + AUTO.col.left, right: base + AUTO.col.right, top: 0, bottom: VH() };
}
function treeRect() { return rectOf('.hv-art img'); }
function hit(a, b) { return a.left < b.right - 1 && a.right > b.left + 1 && a.top < b.bottom - 1 && a.bottom > b.top + 1; }
/* every line of text and every picture now on screen: the things Curio must not rest on */
function boxes() {
  if (boxesCache) return boxesCache;
  var out = [], vh = VH(), vw = VW();
  function add(r) { if (r.width > 1 && r.height > 1 && r.bottom > -40 && r.top < vh + 40 && r.right > 0 && r.left < vw) out.push({ left: r.left, right: r.right, top: r.top, bottom: r.bottom }); }
  if (!HOME) { boxesCache = scan(false); return boxesCache; }
  ['#sheet', '#rf2'].forEach(function (sel) {
    var host = d.querySelector(sel); if (!host) return;
    var hr = host.getBoundingClientRect(); if (hr.bottom < -40 || hr.top > vh + 40) return;
    var tw = d.createTreeWalker(host, NodeFilter.SHOW_TEXT, null), n, rg = d.createRange();
    while ((n = tw.nextNode())) {
      if (!/\S/.test(n.nodeValue)) continue;
      var pe = n.parentElement; if (!pe || pe.closest('script,style,[hidden]')) continue;
      var pr = pe.getBoundingClientRect(); if (pr.bottom < -40 || pr.top > vh + 40 || (!pr.width && !pr.height)) continue;
      rg.selectNodeContents(n); var rs = rg.getClientRects(); for (var i = 0; i < rs.length; i++) add(rs[i]);
    }
    var media = host.querySelectorAll('img,video,canvas,.lh-viz,.cc-play,.lh-chip'); for (var m = 0; m < media.length; m++) add(media[m].getBoundingClientRect());
  });
  var ck = d.querySelector('.ck'); if (ck) add(ck.getBoundingClientRect());
  boxesCache = out; return out;
}
/* ---------- reading a page that is not the home page ---------- */
var visMap = null, fixAnc = null, pageBg = null;
var VFULL = { l: -1e9, t: -1e9, r: 1e9, b: 1e9, hid: false, fx: false }, VFIX = { l: -1e9, t: -1e9, r: 1e9, b: 1e9, hid: false, fx: true }, VHID = { l: 0, t: 0, r: 0, b: 0, hid: true, fx: false };
/* the part of an element that can really be seen: nothing inside a hidden parent, and only what its clipping parents let through */
function vis(e) {
  if (!e || e === d.body || e === d.documentElement) return VFULL;
  var c = visMap.get(e); if (c) return c;
  var p = vis(e.parentElement), cs = w.getComputedStyle(e), out;
  if (p.hid || cs.display === 'none') out = VHID;
  else {
    out = cs.position === 'fixed' ? VFIX : p;
    var ox = cs.overflowX !== 'visible', oy = cs.overflowY !== 'visible';
    if (ox || oy) { var r = e.getBoundingClientRect(); out = { l: ox ? Math.max(out.l, r.left) : out.l, r: ox ? Math.min(out.r, r.right) : out.r, t: oy ? Math.max(out.t, r.top) : out.t, b: oy ? Math.min(out.b, r.bottom) : out.b, hid: false, fx: out.fx }; }
  }
  visMap.set(e, out); return out;
}
function clearCol(c) { return !c || c === 'transparent' || /,\s*0\)$/.test(c); }
var SKIPTAG = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEMPLATE: 1, HEAD: 1, LINK: 1, META: 1, OPTION: 1 };
var MEDIATAG = { IMG: 1, VIDEO: 1, CANVAS: 1, IFRAME: 1, SVG: 1, OBJECT: 1, EMBED: 1, INPUT: 1, TEXTAREA: 1, SELECT: 1 };
/* every line of text, every picture and every drawn box. all = the whole page, otherwise only what is near the screen */
function scan(all) {
  var out = [], vh = VH(), vw = VW(), el2, a, i;
  visMap = new Map();
  if (!fixAnc) {
    fixAnc = new WeakSet(); var every = d.body.getElementsByTagName('*');
    for (i = 0; i < every.length; i++) { el2 = every[i]; if (w.getComputedStyle(el2).position === 'fixed') for (a = el2.parentElement; a && !fixAnc.has(a); a = a.parentElement) fixAnc.add(a); }
    pageBg = [w.getComputedStyle(d.body).backgroundColor, w.getComputedStyle(d.documentElement).backgroundColor];
  }
  function push(r, v) {
    if (v.hid) return;
    var l = Math.max(r.left, v.l), rr = Math.min(r.right, v.r), t = Math.max(r.top, v.t), b = Math.min(r.bottom, v.b);
    if (rr - l <= 1 || b - t <= 1) return;
    if (!all && (b < -40 || t > vh + 40 || rr <= 0 || l >= vw)) return;
    out.push({ left: l, right: rr, top: t, bottom: b, fx: v.fx });
  }
  var tw = d.createTreeWalker(d.body, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, { acceptNode: function (nd) {
    if (nd.nodeType === 3) return /\S/.test(nd.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
    var tg = nd.tagName.toUpperCase();
    if (nd.hidden || SKIPTAG[tg] || nd.hasAttribute('data-curio')) return NodeFilter.FILTER_REJECT;
    var er = nd.getBoundingClientRect();
    if (!er.width && !er.height) return w.getComputedStyle(nd).display === 'none' ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_SKIP;
    if (!all && (er.bottom < -300 || er.top > vh + 300) && !fixAnc.has(nd)) return NodeFilter.FILTER_REJECT;
    var cs = w.getComputedStyle(nd);
    if (cs.display === 'none') return NodeFilter.FILTER_REJECT;
    var seen = cs.visibility !== 'hidden', v;
    if (MEDIATAG[tg]) {
      v = vis(nd.parentElement);
      /* a see-through layer over the whole screen is not content */
      if (seen && !(er.width >= vw * 0.8 && er.height >= vh * 0.8 && cs.pointerEvents === 'none')) push(er, cs.position === 'fixed' ? VFIX : v);
      return NodeFilter.FILTER_REJECT;
    }
    /* ruled lines: a border on any side, or a box that is itself a hairline */
    if (seen) {
      var bt = parseFloat(cs.borderTopWidth) || 0, bb = parseFloat(cs.borderBottomWidth) || 0, bl = parseFloat(cs.borderLeftWidth) || 0, bq = parseFloat(cs.borderRightWidth) || 0;
      if (bt || bb || bl || bq) {
        var bv = cs.position === 'fixed' ? VFIX : vis(nd.parentElement);
        if (bt && cs.borderTopStyle !== 'none' && !clearCol(cs.borderTopColor)) push({ left: er.left, right: er.right, top: er.top, bottom: er.top + Math.max(2, bt) }, bv);
        if (bb && cs.borderBottomStyle !== 'none' && !clearCol(cs.borderBottomColor)) push({ left: er.left, right: er.right, top: er.bottom - Math.max(2, bb), bottom: er.bottom }, bv);
        if (bl && cs.borderLeftStyle !== 'none' && !clearCol(cs.borderLeftColor)) push({ left: er.left, right: er.left + Math.max(2, bl), top: er.top, bottom: er.bottom }, bv);
        if (bq && cs.borderRightStyle !== 'none' && !clearCol(cs.borderRightColor)) push({ left: er.right - Math.max(2, bq), right: er.right, top: er.top, bottom: er.bottom }, bv);
      }
      if ((er.height <= 4 || er.width <= 4) && !clearCol(cs.backgroundColor) && cs.backgroundColor !== pageBg[0] && cs.backgroundColor !== pageBg[1]) push({ left: er.left, right: Math.max(er.right, er.left + 2), top: er.top, bottom: Math.max(er.bottom, er.top + 2) }, cs.position === 'fixed' ? VFIX : vis(nd.parentElement));
    }
    /* a drawn box: a card, a panel, a mock-up. Page-wide bands and page-tall wrappers are the page itself, not content */
    if (seen && er.width < vw * 0.92 && er.height <= vh * 2.5) {
      var bg = cs.backgroundColor;
      if ((bg && bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent' && bg !== pageBg[0] && bg !== pageBg[1]) || cs.backgroundImage !== 'none' || cs.boxShadow !== 'none' || (parseFloat(cs.borderTopWidth) > 0 && parseFloat(cs.borderLeftWidth) > 0 && cs.borderTopStyle !== 'none')) {
        v = vis(nd.parentElement); push(er, cs.position === 'fixed' ? VFIX : v);
      }
    }
    return NodeFilter.FILTER_SKIP;
  } }), n, rg = d.createRange();
  while ((n = tw.nextNode())) {
    var pe = n.parentElement; if (!pe) continue;
    var pv = vis(pe); if (pv.hid || w.getComputedStyle(pe).visibility === 'hidden') continue;
    rg.selectNodeContents(n); var rs = rg.getClientRects(); for (i = 0; i < rs.length; i++) push(rs[i], pv);
  }
  return out;
}
/* something laid over the whole page (a film, a lightbox): Curio keeps out of its way */
function covered() {
  var vw = VW(), vh = VH(), e = d.elementFromPoint(vw / 2, vh / 2);
  for (; e && e !== d.body && e !== d.documentElement; e = e.parentElement) {
    if (e.hasAttribute('data-curio')) return false;
    if (w.getComputedStyle(e).position === 'fixed') { var r = e.getBoundingClientRect(); if (r.width >= vw * 0.7 && r.height >= vh * 0.7) return true; }
  }
  return false;
}
/* where the page's content ends on each side. A side strip counts as empty when content reaches into it for less than an eighth of the page's height */
function autoCol() {
  calibrate(); fixAnc = null;
  var rs = scan(true), doc = d.documentElement.getBoundingClientRect(), vw = VW(), H = Math.max(1, doc.height), items = [];
  rs.forEach(function (r) { if (!r.fx && r.right - r.left < vw * 0.92 && r.right > 0 && r.left < vw) items.push(r); });
  if (items.length < 3) { AUTO.col = null; return; }
  function edge(right) {
    var vals = items.map(function (r) { return Math.round(right ? r.right : -r.left); }).sort(function (x, y) { return y - x; }), uniq = [];
    vals.forEach(function (v) { if (!uniq.length || uniq[uniq.length - 1] - v > 3) uniq.push(v); });
    var best = uniq[0];
    for (var i = 1; i < uniq.length; i++) {
      var c = uniq[i], iv = [], len = 0, s0 = null, e0 = null;
      items.forEach(function (r) { if ((right ? r.right : -r.left) > c + 3) iv.push([r.top, r.bottom]); });
      iv.sort(function (x, y) { return x[0] - y[0]; });
      iv.forEach(function (q) { if (s0 === null) { s0 = q[0]; e0 = q[1]; } else if (q[0] <= e0) e0 = Math.max(e0, q[1]); else { len += e0 - s0; s0 = q[0]; e0 = q[1]; } });
      if (s0 !== null) len += e0 - s0;
      if (len > H * 0.125) break;
      best = c;
    }
    return right ? best : -best;
  }
  var L = Math.max(0, edge(false)), R = Math.min(vw, edge(true));
  AUTO.col = { left: L - doc.left, right: R - doc.left };
  /* is there a margin wide enough for Curio and its card? A margin that holds a fixed list (the chapters) is not empty */
  var vhh = VH();
  function taken(right) {
    var iv = 0, seen = [];
    rs.forEach(function (r) { if (r.fx && (right ? r.left >= R - 4 : r.right <= L + 4)) seen.push([Math.max(0, r.top), Math.min(vhh, r.bottom)]); });
    seen.sort(function (x, y) { return x[0] - y[0]; }); var e1 = 0;
    seen.forEach(function (q) { if (q[1] > e1) { iv += q[1] - Math.max(e1, q[0]); e1 = q[1]; } });
    return iv > vhh * 0.4;
  }
  cramped = (vw - R < 234 || taken(true)) && (L < 234 || taken(false));
  /* one rail: the side with more room */
  var home = (L > (vw - R) + 60) ? 'left' : 'right';
  S.home = home; if (!mounted) S.side = home;
}
function free(r) { var b = boxes(); for (var i = 0; i < b.length; i++) if (hit(r, b[i])) return false; return true; }
function boxAt(x, y, wd, ht) { return { left: x, top: y, right: x + wd, bottom: y + ht }; }

/* ---------- state plumbing ---------- */
function set(patch, cb) { for (var key in patch) S[key] = patch[key]; render(); if (cb) cb(); }
function later(name, fn, ms) { clearTimeout(T[name]); T[name] = setTimeout(fn, ms); }
/* the next question for a place, skipping what one of Curio's own lines has already answered */
function stepIx(sec) { var i = S.prog[sec] || 0; while (told[sec + ':' + i]) i++; return i; }
function nextStep(sec) { var list = STEPS[sec] || []; return list[stepIx(sec)] || null; }
function corner() { return S.layout === 'corner'; }

/* where Curio may sit: a side margin beside the content column, with room for its card */
function off() { return w.innerWidth < 300; }
/* phones and tablets have no empty margin: there Curio is small and stays in the bottom right corner. It never opens its card by itself there */
function phone() { return w.innerWidth < 981; }
/* a laptop page with no empty margin on either side (the case studies, with their chapter list on the left) gets the same small Curio in the corner.
   There it may still open its card by itself, but only while the space for the card is empty */
var cramped = false;
function compact() { return phone() || cramped; }
function cardClear() { boxesCache = null; var h = 236, b = VH() - 72 - (S.lift || 0); return free(boxAt(VW() - 342, b - h, 334, h)); }
var PH = 52, PGAP = 14;
function sideGap() { return cramped && !phone() ? 6 : PGAP; }
/* the corner may be taken: a page's own fixed buttons, the cookie note, or a link the visitor may want to press. Then Curio sits just above it.
   Returns how far to go up, or -1 when a sheet or a film is over the page */
function phoneLift() {
  var vw = VW(), vh = VH(), up = 0;
  for (var pass = 0; pass < 6; pass++) {
    var r = { left: vw - sideGap() - PH, right: vw - sideGap(), bottom: vh - PGAP - up }, hitTop = null; r.top = r.bottom - PH;
    for (var ix = 0; ix < 3; ix++) for (var iy = 0; iy < 3; iy++) {
      var es = d.elementsFromPoint(r.left + 3 + ix * (PH - 6) / 2, r.top + 3 + iy * (PH - 6) / 2);
      for (var i = 0; i < es.length; i++) {
        var e = es[i]; if (e === d.body || e === d.documentElement) break; if (e.closest('[data-curio]')) continue;
        var fx = null; for (var a = e; a && a !== d.body; a = a.parentElement) if (w.getComputedStyle(a).position === 'fixed') { fx = a; break; }
        var tap = fx || (up < 110 ? e.closest('a,button,input,select,textarea,summary,[role="button"]') : null); if (!tap) continue;
        var q = tap.getBoundingClientRect();
        if (fx && q.height > vh * 0.4) return -1;
        /* a whole row or card that is a link stays easy to press beside Curio: only small targets count */
        if (!fx && (q.height > 120 || q.width > vw * 0.6)) continue;
        if (hitTop === null || q.top < hitTop) hitTop = q.top;
      }
    }
    if (hitTop === null) break;
    up = Math.max(up + 6, Math.round(vh - PGAP - hitTop + 8));
    if (up > vh * 0.4) { up = 0; break; }
  }
  return up;
}
function place(yWanted, side) {
  var vw = VW(), vh = VH(), col = colRect();
  var y = Math.min(Math.max(84, yWanted), vh - 108);
  if (!col) return cornerSpot();
  var right = (side || S.home) === 'right', m = right ? vw - col.right : col.left;
  if (m >= 436) return { x: right ? col.right + 28 : col.left - 116, y: y, layout: 'side', cw: 300 };
  if (m >= 246) return { x: right ? col.right + 18 : col.left - 106, y: y, layout: 'stack', cw: Math.min(300, Math.floor(m - 26)) };
  /* a few pixels short (a 1280px laptop): on other pages tuck in closer rather than disappear */
  if (!HOME && m >= 234) return { x: right ? col.right + 10 : col.left - 98, y: y, layout: 'stack', cw: Math.floor(m - 18), tight: true };
  var c = cornerSpot(); c.cw = Math.max(220, Math.min(300, Math.floor(vw - col.right - 14))); return c;
}
function cornerSpot() {
  if (compact()) { var lf = phoneLift(); return { x: VW() - sideGap() - PH, y: VH() - PGAP - PH - Math.max(0, lf), layout: 'corner', cw: 320, lift: Math.max(0, lf), gone: lf < 0 }; }
  var vw = VW(), vh = VH(), x = vw - 92, y = vh - 92, ck = d.querySelector('.ck.on');
  if (ck) { var r = ck.getBoundingClientRect(); if (r.width && r.right > x && r.top < vh) y = Math.max(84, r.top - 96); }
  return { x: x, y: y, layout: 'corner', cw: 300 };
}
function overlayOpen() { return !!d.querySelector('.ov.on,.ov.open,.lh-ov.on') || d.documentElement.classList.contains('lh-lock'); }
/* beside the tree, on its right, with room between them: that part of the column is empty */
var TREE_GAP = 72, treeClick = 0;
/* the visitor is setting birds free: Curio keeps to the corner of the screen until they have stopped for a while */
function playing() { return Date.now() - treeClick < 7000; }
function placeTree(r) {
  var base = place(r.top + 8, S.home), vw = VW();
  if (base.layout !== 'corner' && r.right + TREE_GAP + 404 <= vw && S.home === 'right') return { x: r.right + TREE_GAP, y: Math.min(Math.max(84, r.top + 8), VH() - 108), layout: 'side', beside: true, cw: 300 };
  return base;
}
/* the discipline: if the spot is on top of something, slide to the nearest clear spot in the same margin */
function cardRoom(cw) { return cw >= 280 ? 380 : 440; }
function nestFree(x, yy, t, side) {
  if (HOME || !t) return free(boxAt(x - 6, yy - 10, 100, 104));
  /* on other pages Curio also keeps a little air between itself and whatever is nearest */
  var inner = t.tight ? 8 : 16, toRight = side !== 'left';
  if (!free(boxAt(x - (toRight ? inner : 16), yy - 22, 104 + inner, 130))) return false;
  var vw = VW(), vh = VH(), cw = t.cw || 300, H = cardRoom(cw), right = toRight, xs, es, i, j, air = t.tight ? 6 : 8;
  if (t.layout === 'side') { xs = [right ? x + 96 : x - cw - 8]; es = [[yy - 6, 0], [yy + 94, 1]]; }
  else { xs = right ? [x, vw - cw - 8] : [x + 88 - cw, 8]; es = [[yy + 96, 0], [yy - 8, 1]]; }
  for (i = 0; i < xs.length; i++) for (j = 0; j < es.length; j++) {
    var cx = Math.min(Math.max(8, xs[i]), Math.max(8, vw - cw - 8)), top = es[j][1] ? es[j][0] - H : es[j][0];
    if (top >= 8 && top + H <= vh - 8 && free(boxAt(cx - air, top - 8, cw + 2 * air, H + 16))) return true;
  }
  return false;
}
function clearY(x, y, t, side) {
  var vh = VH(), lo = 84, hi = vh - 108;
  /* Curio's footprint includes the room it needs to bob. On other pages its card must have clear room too */
  function ok(yy) { return nestFree(x, yy, t, side); }
  if (ok(y)) return y;
  for (var step = 12; step <= 420; step += 12) {
    var dn = y + step, up = y - step;
    if (dn <= hi && ok(dn)) return dn;
    if (up >= lo && ok(up)) return up;
  }
  return null;
}

/* proximity is context: the section on the reading line is what Curio talks about, and it floats beside it */
function placeNow() {
  var vh = VH(), mid = vh * 0.42, best = null, bestD = 1e9, headR = null;
  ORDER.forEach(function (key) {
    var r = boxRect(key); if (!r || (!r.width && !r.height)) return;
    if (r.bottom < 60 || r.top > vh - 60) return;
    var dd = (r.top <= mid && r.bottom >= mid) ? 0 : Math.min(Math.abs(r.top - mid), Math.abs(r.bottom - mid));
    if (key === S.ctx) dd -= 40;
    if (dd < bestD) { bestD = dd; best = key; headR = headRect(key) || r; }
  });
  if (bestD > 150) best = null;
  return { best: best, headR: headR };
}
/* Curio itself is moving the page (the visitor pressed OK on "take me there"): what is open stays open */
function led() { return jumping || Date.now() < ledUntil; }
/* the hello is never cut short by a scroll: it finishes, wherever the visitor has got to */
function helloOn() { return S.topic === 'intro' && S.phase === 'typing'; }
/* would Curio speak up by itself at this place? Only if it has a line it has not said yet. On a return: only after they really went somewhere else, and not straight after it last spoke here */
function canOffer(c) {
  if (!c || ignored >= 2 || nudged[c + ':x'] || S.declined[c]) return false;
  if (!(HOME && c === 'tree' && !treeSaid && !compact()) && !nextNote(c)) return false;
  return !offered[c] || (!!left[c] && Date.now() - (spokeAt[c] || 0) > BACK_MS);
}
/* a move the visitor asked for is quicker than one Curio makes by itself */
function syncNow(force) { hurry = true; var r = sync(force); hurry = false; return r; }
function sync(force) {
  if (drag || !mounted) return false;
  if (off()) { if (S.open || S.hint) set({ open: false, pinned: false, hint: false }); return false; }
  calibrate(); boxesCache = null;
  var vh = VH(), pn = placeNow(), best = pn.best, headR = pn.headR;
  if (force && SEC[force]) { var fr = headRect(force); if (fr) { best = force; headR = fr; } }
  var treeR = null;
  if (best === 'tree') { treeR = treeRect(); if (!treeR || !treeR.height) { best = null; treeR = null; } }
  /* on a phone Curio may have moved the page itself, to show the words it is quoting: the place stays the one it was asked about */
  if (compact() && hold && S.open && !force) best = S.ctx;
  /* the visitor has moved on to another place: what was open belongs to the old one */
  if (S.open && !force && best !== S.ctx && !led() && !helloOn()) vanish('quick');
  var patch = { ctx: best };
  /* a mark made for an answer about the whole page (the email link) stays until it leaves the screen */
  if (hlRange && S.hlSec === '*') { var keepL = firstLine(hlRange); if (!keepL || keepL.bottom < 0 || keepL.top > vh) clearMark(); }
  else if (hlRange && S.hlSec !== best) clearMark();
  var first = hlRange ? firstLine(hlRange) : null;
  var yT = S.small ? vh : S.homeY;
  if (best && best !== 'tree' && best !== 'top') yT = first ? first.top - 30 : headR.top - 10;
  else if (best === 'top' && first) yT = first.top - 30;
  var side = S.home, t;
  if (compact() || (HOME && playing())) { t = cornerSpot(); side = S.home; }
  else if (treeR) { t = placeTree(treeR); if (t.beside) side = 'right'; }
  else {
    var col = colRect();
    if (best && first && col) { var cx = (col.left + col.right) / 2; if (first.right <= cx) side = 'left'; else if (first.left >= cx) side = 'right'; }
    t = place(yT, side);
    if (t.layout === 'corner' && side !== S.home) { side = S.home; t = place(yT, side); }
  }
  /* nowhere clear to stand: on the home page keep the spot; on other pages step aside until there is room */
  var away = false;
  if (compact()) away = !!t.gone || (!HOME && covered());
  else if (HOME) { if (t.layout !== 'corner') { var cyy = clearY(t.x, t.y, t, side); if (cyy !== null) t.y = cyy; } }
  else {
    /* other pages: the margin beside the words being shown, else the page's usual margin, else the opposite one
       (a chapter rail may have taken one of them). No clear spot in any of them: Curio steps aside */
    var tries = [side, S.home, S.home === 'right' ? 'left' : 'right'], found = false, tried = {};
    for (var ti = 0; ti < tries.length && !found; ti++) {
      var s2 = tries[ti]; if (tried[s2]) continue; tried[s2] = true;
      var t2 = place(yT, s2); if (t2.layout === 'corner') continue;
      var c2 = clearY(t2.x, t2.y, t2, s2); if (c2 === null) continue;
      side = s2; t = t2; t.y = c2; found = true;
    }
    if (!found) away = true;
  }
  if (!HOME && (!ORDER.length || (!compact() && covered()))) away = true;
  patch.away = away;
  if (away) { patch.open = false; patch.pinned = false; patch.hint = false; patch.nudge = false; patch.think = false; clearTimeout(T.hintIn); clearTimeout(T.fade); clearInterval(T.typing); if (S.phase === 'typing') patch.phase = 'ready'; }
  var crossing = side !== S.side && !reduce && t.layout !== 'corner' && S.layout !== 'corner' && S.open;
  patch.lift = t.lift || 0; patch.layout = t.layout; patch.beside = !!t.beside; patch.side = side; patch.cw = t.cw || 300;
  if (Math.abs(t.x - S.x) > 6 || Math.abs(t.y - S.y) > 6) {
    patch.x = t.x; patch.y = t.y; patch.flying = !reduce && !compact(); patch.fly = hurry ? FAST : FLY;
    if (crossing) { patch.crossing = true; hov.c = false; }
    later('land', function () { set({ flying: false, crossing: false }); }, patch.fly + 40);
  }
  if (best !== S.ctx && S.phase !== 'typing' && !jumping) {
    var st = best && !S.declined[best] ? nextStep(best) : null;
    patch.ask = st ? st.ask : null;
    if (st) { patch.typed = ''; patch.note = ''; patch.topic = 'ask'; patch.phase = 'ready'; }
    /* the label shows only where Curio would not speak by itself: after two closed offers in a row */
    if (st && ignored >= 2 && best !== 'top' && (best !== 'tree' || treeSaid) && !S.open && !S.small && !away && !hinted[best] && t.layout !== 'corner') { hinted[best] = true; later('hintIn', function () { showHint(); }, reduce ? 0 : FLY); }
    else if (!best) { clearTimeout(T.hintIn); if (S.hint) patch.hint = false; }
  }
  var moved = best !== S.ctx;
  if (best && best !== lastPlace) { if (lastPlace) { left[lastPlace] = true; delete hinted[lastPlace]; } lastPlace = best; }
  set(patch);
  if (moved) { freshRows(); render(); }
  return !!patch.crossing;
}

/* ---------- pointing at the words an answer came from ---------- */
/* the words of an element as one string, with a note of where each letter lives. On other pages a line break or a new block counts as a space */
function flat(host) {
  var tw = d.createTreeWalker(host, NodeFilter.SHOW_TEXT | (HOME ? 0 : NodeFilter.SHOW_ELEMENT), null), n, str = '', map = [], lastSpace = true, prev = null, br = false, glued = false;
  while ((n = tw.nextNode())) {
    if (n.nodeType === 1) { if (n.tagName === 'BR') br = true; continue; }
    var v = n.nodeValue;
    if (!HOME && n.parentElement && n.parentElement.closest('[aria-hidden="true"]')) continue;
    if (!HOME && prev && !lastSpace && /\S/.test(v.charAt(0))) {
      var gap = br, a = n.parentElement, b = prev.parentElement;
      if (!gap && a !== b) {
        var e = a.contains(prev) ? b : a; gap = w.getComputedStyle(e).display !== 'inline';
        /* two labels set side by side with no space between them: this is not a sentence */
        if (!gap && /[A-Za-z0-9]$/.test(str) && /[A-Za-z0-9]/.test(v.charAt(0))) { gap = true; glued = true; }
      }
      if (gap) { str += ' '; map.push([n, 0]); lastSpace = true; }
    }
    for (var i = 0; i < v.length; i++) {
      var ch = v.charAt(i), sp = /\s/.test(ch);
      if (sp) { if (lastSpace) continue; str += ' '; map.push([n, i]); lastSpace = true; }
      else { str += ch; map.push([n, i]); lastSpace = false; }
    }
    if (/\S/.test(v)) { prev = n; br = false; }
  }
  return { str: str, map: map, glued: glued };
}
function findRange(host, needle) {
  if (!host || !needle) return null;
  var f = flat(host), at = f.str.indexOf(needle); if (at < 0) return null;
  var a = f.map[at], b = f.map[at + needle.length - 1], rg = d.createRange();
  rg.setStart(a[0], a[1]); rg.setEnd(b[0], Math.min(b[1] + 1, b[0].nodeValue.length)); return rg;
}
function markFor(sec, st) {
  var host = boxEl(sec); if (!host) return null;
  if (st.link) {
    var as = host.querySelectorAll('a');
    for (var i = 0; i < as.length; i++) if (as[i].textContent.replace(/\s+/g, ' ').trim().indexOf(st.link) === 0) { var rg = d.createRange(); rg.selectNodeContents(as[i]); return rg; }
    return null;
  }
  return st.mark ? findRange(host, st.mark) : null;
}
function lineRects(range) {
  var lines = [], rs = range.getClientRects();
  for (var i = 0; i < rs.length; i++) {
    var r = rs[i]; if (r.width < 2) continue;
    var mid = (r.top + r.bottom) / 2, line = null;
    for (var j = 0; j < lines.length; j++) if (mid > lines[j].top && mid < lines[j].bottom) { line = lines[j]; break; }
    if (line) { line.right = Math.max(line.right, r.right); line.left = Math.min(line.left, r.left); line.top = Math.min(line.top, r.top); line.bottom = Math.max(line.bottom, r.bottom); }
    else lines.push({ left: r.left, right: r.right, top: r.top, bottom: r.bottom });
  }
  lines.sort(function (a, b) { return a.top - b.top; });
  return lines;
}
function firstLine(range) { var l = lineRects(range); return l.length ? l[0] : null; }
var nativeHL = !!(w.CSS && CSS.highlights && w.Highlight);
function setMark(range, sec, more) {
  hlRange = range; hlMore = more || []; S.hlSec = sec;
  if (nativeHL) { try { var hh = new Highlight(range); hlMore.forEach(function (r) { hh.add(r); }); CSS.highlights.set('curio', hh); } catch (e) { nativeHL = false; } }
  drawMark();
}
function clearMark() {
  hlRange = null; hlMore = []; S.hlSec = null;
  if (w.CSS && CSS.highlights) { try { CSS.highlights.delete('curio'); } catch (e) {} }
  hlLayer.textContent = '';
}
/* browsers without text highlighting get tinted boxes that follow the words as the page scrolls */
function drawMark() {
  if (nativeHL || !hlRange) { hlLayer.textContent = ''; return; }
  var ls = lineRects(hlRange); hlMore.forEach(function (r) { ls = ls.concat(lineRects(r)); }); hlLayer.textContent = '';
  ls.forEach(function (r) { var b = el('div', 'curio-hl'); b.style.left = px(r.left - 3, 'x'); b.style.top = px(r.top, 'y'); b.style.width = ((r.right - r.left + 6) / cal.k) + 'px'; b.style.height = ((r.bottom - r.top) / cal.k) + 'px'; hlLayer.appendChild(b); });
}

/* ---------- speaking ---------- */
function showHint(text) {
  clearTimeout(T.hint);
  if (S.open || S.small || S.away || drag || off()) return;
  set({ hint: true, hintText: text || 'Ask me' });
  later('hint', function () { set({ hint: false }); }, text ? 5200 : 4500);
}
function type(text, topic, note) {
  clearInterval(T.typing); clearTimeout(T.askT); clearTimeout(T.fade); stopSmoke();
  var auto = topic === 'intro' || topic === 'tip';
  clearTimeout(T.hint); clearTimeout(T.hintIn);
  S.think = false; S.cta = null; if (!auto) S.nudge = false;
  function done() {
    later('askT', function () {
      var c = S.ctx, st = topic !== 'tip' && c && !S.declined[c] ? nextStep(c) : null;
      /* the hello leads into Curio's first question. The tree line says one thing */
      if (topic === 'intro' && !HOME) { set({ phase: 'ready', ask: null, note: '' }); fadeIn(4500); return; }
      if (topic === 'intro') {
        fadeIn(STAY_HELLO);
        if (!st || corner() || S.away || !S.open) { set({ phase: 'ready', ask: null, note: '' }); return; }
        offered[c] = true; freshRows();
        set({ phase: 'ready', auto: false, nudge: true, ask: st.ask, note: '' }); return;
      }
      freshRows();
      set({ phase: 'ready', ask: st ? st.ask : null, note: note || '' });
      fadeIn(topic === 'tip' ? STAY_TIP : STAY_ANSWER);
    }, reduce ? 0 : (topic === 'intro' ? 1100 : 500));
  }
  srSpan.textContent = text + (note ? ' ' + note : '');
  if (reduce) { set({ open: true, small: false, auto: auto, hint: false, topic: topic, typed: text, full: text, ask: null, note: '', phase: 'typing', keepCtx: S.ctx }); done(); return; }
  set({ open: true, small: false, auto: auto, hint: false, topic: topic, typed: '', full: text, ask: null, note: '', phase: 'typing', keepCtx: S.ctx });
  var i = 0;
  T.typing = setInterval(function () {
    i += 2;
    if (i >= text.length) { clearInterval(T.typing); set({ typed: text }); done(); }
    else set({ typed: text.slice(0, i) });
  }, auto ? 44 : 34);
}
/* things Curio does for the visitor when they press OK */
function act(st, immediate) {
  var a;
  if (st.go) { if (!immediate) later('go', function () { leaving(); w.location.href = st.go; }, reduce ? 300 : 1500); return; }
  if (!immediate) return;
  if (st.act === 'resume') { a = d.querySelector('#rf2 a[href$=".pdf"]'); if (a) w.open(a.href, '_blank', 'noopener'); }
  else if (st.act === 'essay') { a = d.querySelector('#writing a.blog-card'); if (a) w.open(a.href, '_blank', 'noopener'); }
  else if (st.act === 'film') { later('act', function () { var b = d.querySelector('.lh-band .ex-btn'); if (b) b.click(); clearTimeout(T.fade); set({ open: false, pinned: false }); }, reduce ? 200 : 1300); }
  else if (st.act === 'episode') { later('act', function () { var b = d.querySelector('#curiocast .cc-play'); if (b) b.click(); }, reduce ? 200 : 900); }
}
function run(sec, st, prefix) {
  offered[sec] = true;
  var prog = {}; for (var key in S.prog) prog[key] = S.prog[key]; prog[sec] = stepIx(sec) + 1;
  if (st.jumpTo) { clearMark(); set({ prog: prog }); jump(st.jumpTo, ''); return; }
  var range = markFor(sec, st), text = st.say, more = null;
  if (st.dyn) { var dr = typeof st.dyn === 'function' ? st.dyn() : DYN[st.dyn](); text = dr.say; range = dr.range || null; more = dr.more || null; }
  if (st.contact) {
    var as = d.querySelectorAll('#rf2 .rf2-t a');
    if (as.length >= 2) { text = 'Email ' + as[0].textContent.trim() + ', or call ' + as[1].textContent.trim() + '.'; range = d.createRange(); range.setStartBefore(as[0]); range.setEndAfter(as[1]); }
  }
  var note = st.from ? 'From the ' + st.from + '.' : '';
  function say() { type((prefix || '') + text, st.exp ? 'exp' : 'answer', note); act(st, false); }
  clearTimeout(T.say);
  act(st, true);
  if (range) setMark(range, sec, more); else clearMark();
  hold = false;
  if (compact() && range && !st.scrollTo) {
    var fl = firstLine(range), vhp = VH();
    /* on a laptop the words need moving only if they are off the screen, or where the card will be */
    var move = fl && (phone() ? fl.top < 70 || fl.bottom > vhp * 0.42 : fl.top < 24 || fl.bottom > vhp - 24 || (fl.right > VW() - 350 && fl.bottom > vhp - 340));
    /* a long chapter: words more than a screen away are not worth losing the reader's place for */
    if (move && Math.abs(fl.top - vhp * 0.16) < vhp * (phone() ? 1.1 : 0.8)) { hold = true; ledUntil = Date.now() + 1600; w.scrollBy({ top: fl.top - vhp * 0.16, behavior: reduce ? 'auto' : 'smooth' }); }
  }
  set({ prog: prog, ask: null, pinned: true }, function () { if (syncNow()) later('say', say, FAST); else say(); });
  if (st.scrollTo && SEC[st.scrollTo]) { ledUntil = Date.now() + 3500; offered[st.scrollTo] = true; var t = secEl(st.scrollTo); if (t) t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: (HOME && st.scrollTo === 'work') ? 'center' : 'start' }); }
}
/* OK: a short thought first, then the answer */
function ok() {
  if (S.think) return;
  engaged(); clearTimeout(T.fade); S.nudge = false;
  var sec = S.ctx, st = sec ? nextStep(sec) : null; if (!st) return;
  if (reduce) { run(sec, st, ''); return; }
  set({ think: true, pinned: true });
  later('okT', function () { set({ think: false }); run(sec, st, ''); }, 600);
}
function notNow() {
  var sec = S.ctx, dec = {}; for (var key in S.declined) dec[key] = S.declined[key]; if (sec) dec[sec] = true;
  vanish('slow'); set({ declined: dec, ask: null });
}
/* a question asked from anywhere: go to the place on the page that answers it, then answer */
/* on other pages a place is a heading: bring it to a third of the way down the screen, clear of any bar stuck to the top */
function headTo(e) {
  var old = e.style.scrollMarginTop; e.style.scrollMarginTop = '34vh';
  e.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  setTimeout(function () { e.style.scrollMarginTop = old; }, 3000);
}
function jump(sec, prefix) {
  var host = secEl(sec);
  var dec = {}; for (var k1 in S.declined) dec[k1] = S.declined[k1]; dec[sec] = false;
  var prog = {}; for (var k2 in S.prog) prog[k2] = S.prog[k2]; prog[sec] = 0;
  Object.keys(told).forEach(function (k) { if (k.indexOf(sec + ':') === 0) delete told[k]; });
  hold = false; jumping = true; ledUntil = Date.now() + 5000; clearTimeout(T.fade); stopSmoke();
  set({ declined: dec, prog: prog, pinned: true, small: false, ask: null, open: true });
  if (host && HOME) host.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
  else if (host) headTo(host);
  var tries = 0;
  later('jump', function arrive() {
    /* a long page can grow while it scrolls (pictures arriving), leaving the heading short of its place: go again */
    if (!HOME && host && tries < 3) { var hr = host.getBoundingClientRect(), vh = VH(); if (hr.top < vh * 0.1 || hr.top > vh * 0.4) { tries += 1; headTo(host); later('jump', arrive, reduce ? 120 : 1200); return; } }
    syncNow(sec); jumping = false; ledUntil = Date.now() + 1800; var st = nextStep(sec); if (st) run(sec, st, prefix);
  }, reduce ? 80 : 1500);
}
function browse() {
  clearMark(); vanish('slow');
  set({ small: true, ask: null }, function () { sync(); });
}
/* Curio says one line about Amrit that belongs to this place. The link under it, if there is one, is all it asks for */
function sayNote(n) {
  clearTimeout(T.hint); clearTimeout(T.hintIn); freshRows(); stopSmoke(); markSaid(n, S.ctx);
  set({ open: true, pinned: false, small: false, auto: false, hint: false, think: false, phase: 'ready', ask: null, typed: n.say, full: n.say, note: '', topic: 'note', nudge: true, cta: n, keepCtx: S.ctx }, function () { sync(); });
  fadeIn(Math.max(9000, 3500 + n.say.length * 75));
}
function followNote(e) {
  var c = S.cta; engaged(); if (!c) { e.preventDefault(); return; }
  if (c.href) { if (c.blank) later('fade', function () { vanish('slow'); }, 500); return; }
  e.preventDefault();
  if (c.to) jump(c.to, '');
  else if (c.act) { clearTimeout(T.fade); act({ act: c.act }, true); if (c.act !== 'film') later('fade', function () { vanish('slow'); }, 1200); }
}
/* ---------- what Curio says by itself ----------
   It tells, it does not ask: one short line worth knowing about Amrit, then at most one link. Every line is taken from Amrit's own pages.
   Each is said once. Where there is nothing worth adding, Curio stays quiet.
   say: the line, or a function that reads the page. cta: the words of the link; go / open / to / act: what it does. covers: the question this line has already answered */
var NOTES = HOME ? {
  'top': [
    { say: 'Amrit came to product through graphic design, fashion, and a denim label he co-founded.', cta: 'His story', go: 'about.html' },
    { say: 'He is based in Noida, and has been at Sirion for five years.', cta: 'How to reach him', to: 'contact' }
  ],
  'tree': [
    { when: 'flown', say: function () { return 'You have set ' + birdWord(birdCount().n) + ' free so far. The tree is Amrit\u2019s own ink drawing.'; }, covers: 0 },
    { say: 'The tree is Amrit\u2019s own ink drawing. He began as a graphic designer.' }
  ],
  'work': [
    { say: 'In the AI contract review he designed, every AI answer opens the exact sentence it came from.', cta: 'See how he did it', go: 'auto-extraction.html' },
    { say: 'In 2024 he won Best AI-Driven Design Concept at Sirion.', cta: 'See the projects', go: 'work.html' },
    { say: 'At Airtel, one issue alone was driving over four million calls. He rebuilt help around what people were calling about.' }
  ],
  'writing': [
    { say: 'One of his essays asks when an AI should speak. I try to follow it.', cta: 'Read that one', open: function () { return essayLink(/when ai knows/i); } },
    { say: 'That idea, when an AI should speak, also has a full paper behind it.', cta: 'Open the paper', go: 'sensitivity-paper.html' }
  ],
  'talks': [
    { say: 'The concept he spoke about: AI shows a reviewer the risky parts of a contract, suggests fixes, and drafts new clauses.', covers: 1, cta: 'Watch the concept video', go: 'about.html#talk' },
    { say: 'A version of that idea later shipped in Sirion. He says plainly which part was his: the first concept and the talk.' }
  ],
  'side projects': [
    { say: 'Curiofinds runs on 140 rules he wrote before the screens. One of them: no exact quote from the source, no card.', cta: 'See how it was made', go: 'curiofinds-story.html' },
    { say: 'Zhero didn\u2019t survive, and he says so. It taught him to manage people and run a production pipeline.', cta: 'The Zhero story', go: 'zhero.html' },
    { say: 'I\u2019m from here too. I began as the Curiofinds mascot.' }
  ],
  'film': [
    { say: 'The film asks five questions people have about AI answers. His projects are his answers to them.', cta: 'Play the short film', act: 'film' }
  ],
  'essays': [
    { say: function () { var e = newestEssay(); return e ? 'Amrit also loves to write. His newest is \u201c' + e.title + '\u201d' + (/[.!?]$/.test(e.title) ? '' : '.') : null; }, cta: 'Read it', open: function () { var e = newestEssay(); return e ? e.href : null; } },
    { say: '\u201cWhen AI Knows the Answer\u201d is also a case study on this site, with the test that changed the design.', cta: 'Open the case study', go: 'sensitivity-scroll.html' }
  ],
  'curiocast': [
    { say: function () { var b = d.querySelector('#curiocast .cc-ep .cc-tx b'); return b ? 'He makes this podcast too. A good one to start with: \u201c' + tx(b) + '\u201d' + (/[.!?]$/.test(tx(b)) ? '' : '.') : null; }, cta: 'Play it', act: 'episode' }
  ],
  'contact': [
    { say: 'Amrit is available for Lead and Staff roles. His email and phone are right here.', covers: 0 }
  ]
} : ({
  'work.html': [
    { at: 'Sirion', say: 'He calls that 5% to 23% a signal, not proof. The case study lists what else had changed.', cta: 'Read that case study', go: 'auto-extraction.html' },
    { at: 'Did it find every piece', say: 'He wanted search to land on the deal. Engineering wanted the document. The case study shows how it settled.', cta: 'Read the case study', go: 'search.html' },
    { at: 'Can I see the exact words', say: 'Testing showed him he had mixed up two tasks here, scanning and reviewing. So he designed for both.', cta: 'Read the case study', go: 'auto-extraction.html' },
    { at: 'If I accept it', say: 'This one isn\u2019t in the product yet. He builds a working prototype first, so people react to the real thing.' },
    { at: 'Does it need me now', say: 'Sensitivity asks when an AI agent should stay quiet, hint, or interrupt. I try to follow it.', cta: 'Read how he got there', go: 'sensitivity-scroll.html' },
    { at: 'Bharti Airtel', say: 'What he took from Airtel: at that scale, one unclear choice becomes millions of moments of friction.' },
    { at: 'Earlier', say: 'Zhero was his own brand. It didn\u2019t survive, and it taught him to manage people and run production.', cta: 'The Zhero story', go: 'zhero.html' },
    { at: 'Education', say: 'That UX India talk was his concept for AI-assisted contract redlining.', cta: 'Watch the concept video', go: 'about.html#talk' }
  ],
  'about.html': [
    { at: 'I design for difficult', say: 'In 2013 he was designing at Lee Cooper. Contracts and AI came much later.', cta: 'See the work', go: 'work.html' },
    { at: 'A career made', say: 'Between the first two chapters there was a bag brand of his own, Zhero Denim.', cta: 'The Zhero story', go: 'zhero.html' },
    { at: 'Hypothesis', say: 'You can see this at work in Auto Extraction, where testing changed the design.', cta: 'Read that case study', go: 'auto-extraction.html' },
    { at: 'This idea was picked', say: 'A year after this talk he won Best AI-Driven Design Concept at Sirion.' },
    { at: 'Experience', say: 'Alongside the job he took an executive program in strategy and leadership at XLRI.', cta: 'Open his r\u00e9sum\u00e9', open: function () { return 'Amrit-Kumar-Resume.pdf'; } }
  ],
  'curiofinds-story.html': [
    { at: 'Curiofinds', exact: true, say: 'The idea behind it: learn something useful in 60 seconds, and be able to check where it came from.' },
    { at: 'It started as about 50', say: 'What the first cards taught him: more cards doesn\u2019t mean more knowledge.' },
    { at: 'Who else does this', say: 'Before building more, he mapped it against Substack, Medium, Deepstash, Blinkist and others.' },
    { at: 'I wrote the rules', say: '140 rules, written before the screens. When two clash, the lower number wins.' },
    { at: 'How a card gets made', say: 'One part writes and another part checks, because the writer can\u2019t grade its own work.' },
    { at: 'AI writes the code', say: 'What must never happen isn\u2019t left to a prompt here. It lives in code.' },
    { at: 'Curio, the mascot', say: 'This part is about me.' },
    { at: 'What I learned', say: 'He would rather show fewer cards than fill the feed with weak ones.', cta: 'See his work at Sirion', go: 'work.html' }
  ],
  'zhero.html': [
    { at: 'Zhero Denim', say: 'Before contracts and AI, Amrit co-founded a bag brand and led its creative side.' },
    { at: 'The research', say: 'They mapped the whole market before making a single bag.' },
    { at: 'One bag I designed', say: 'He started from how heavy bags change the way people walk, then designed the bag.' },
    { at: 'What I learned', say: 'It didn\u2019t survive, and he says so. It taught him to manage people and run a production pipeline.', cta: 'See what he does now', go: 'work.html' }
  ],
  'auto-extraction.html': [
    { at: 'An AI can extract', say: 'Amrit led this design, from research to prototyping and testing.' },
    { at: 'What I discovered', say: 'Reviewers relied on the contract, not on the AI\u2019s score. The new screen starts from the contract.' },
    { at: 'Then, hover cards', say: 'This worked for one value. Then he pictured doing it across 128.' },
    { at: 'What testing changed', say: 'Testing showed he had mixed up two tasks, scanning and reviewing. So he designed for both.' },
    { at: 'What happened after', say: 'He calls the retention number a signal, not proof, and lists what else had changed.' },
    { at: 'What I learned', say: 'His takeaway: the AI finding an answer is only the beginning. Someone still has to decide if it\u2019s right.' }
  ],
  'search.html': [
    { at: 'Did it find every piece', say: 'This one is partly live in AskSirion. Amrit designed it alongside a co-designer.' },
    { at: 'From a fixed hierarchy', say: 'He wanted results to land on the deal. Engineering wanted the document. Neither was right every time.' },
    { at: 'When a question can mean', say: 'Almost nobody used the thumbs up or down. The real problem was questions with more than one meaning.' },
    { at: 'Where the work stands', say: 'He marks what is live, what is still being built, and what is only a prototype.' }
  ],
  'sensitivity-scroll.html': [
    { at: 'When AI knows', say: 'I try to follow this one myself: stay quiet, hint, or speak.' },
    { at: 'Where it started', say: '200 AI insights by morning. A person can act on a handful.' },
    { at: 'What testing changed', say: 'Seven people tried it. One of their answers surprised him, and it changed the design.' }
  ],
  'sensitivity-paper.html': [
    { at: 'Sensitivity', say: 'This is Amrit\u2019s long version of one idea: how much attention a finding deserves.', cta: 'Read the shorter one', go: 'sensitivity-scroll.html' },
    { at: 'Confidence is not', say: 'An AI can be sure and still not be worth interrupting you for.' }
  ],
  'sketchbook.html': [
    { at: 'Sketchbook', say: 'Thirteen boards: the small parts behind the big case studies. Look around, I\u2019ll stay out of the way.' }
  ]
}[(w.location.pathname.split('/').pop() || 'index.html').replace(/^([a-z-]+)$/, '$1.html')] || []);
var said = {}, told = {};
function newestEssay() {
  var a = d.querySelector('#writing a.blog-card'); if (!a) return null;
  var h = a.querySelector('.blog-t') || a.querySelector('h3,h4,b,strong'), t = tx(h || a).replace(/\s*[\u2192\u2197]\s*$/, '').trim();
  return t ? { title: t, href: a.href } : null;
}
function essayLink(re) { var as = d.querySelectorAll('#writing a.blog-card'); for (var i = 0; i < as.length; i++) if (re.test(as[i].textContent)) return as[i].href; return null; }
/* the next line worth saying at a place, or nothing */
function nextNote(c) {
  if (!c) return null;
  var list = NOTES, i, n, key, t;
  if (HOME) list = NOTES[c] || [];
  for (i = 0; i < list.length; i++) {
    n = list[i]; key = (HOME ? c : 'p') + ':' + i; if (said[key]) continue;
    if (!HOME) { t = SEC[c] ? SEC[c].title : ''; if (n.exact ? t !== n.at : t.toLowerCase().indexOf(n.at.toLowerCase()) !== 0) continue; }
    if (n.when && (n.when === 'flown') !== (birdCount().n > 0)) continue;
    var say = typeof n.say === 'function' ? n.say() : n.say; if (!say) continue;
    var href = n.go || (n.open ? n.open() : null);
    return { key: key, say: say, cta: (n.cta && (href || n.to || n.act)) ? n.cta : null, href: href, blank: !!n.open, to: n.to, act: n.act, covers: n.covers };
  }
  return null;
}
function markSaid(n, c) { said[n.key] = true; if (n.covers != null) told[c + ':' + n.covers] = true; }
/* let what is open dissolve after a while. Never under the visitor's pointer or keyboard, and never mid-sentence */
function fadeIn(ms) {
  later('fade', function gone() {
    if (!S.open) return;
    if (hov.k || hov.c || drag || S.think || S.phase === 'typing' || jumping || card.querySelector(':focus-visible')) { later('fade', gone, 4000); return; }
    vanish('slow');
  }, ms);
}
/* ---------- the glare ----------
   While Curio thinks, one soft side glare passes over the part of the page it is about to speak about, and only over that part: "I am reading this".
   Once per place, never again. It ends at Curio's side. */
function scanArea(key) {
  var rs = [], st = nextStep(key), h = headRect(key), rg = null, i;
  if (HOME && key !== 'top') { var b = key === 'tree' ? treeRect() : boxRect(key); if (b) rs.push(b); }
  else {
    /* only the words themselves, if they are on screen, and their heading when it is right above them */
    try { if (st && typeof st.dyn === 'function') { var dr = st.dyn(); rg = dr.range; (dr.more || []).forEach(function (r) { rs.push(r.getBoundingClientRect()); }); } else if (st && st.mark) rg = markFor(key, st); } catch (e) { rg = null; }
    if (rg) { var ls = rg.getClientRects(); for (i = 0; i < ls.length; i++) if (ls[i].width > 1) rs.push(ls[i]); }
    rs = rs.filter(function (r) { return r.bottom > 20 && r.top < VH() - 20; });
    if (!rs.length) return null;
    var wt = Math.min.apply(null, rs.map(function (r) { return r.top; }));
    if (h && h.bottom > 0 && wt - h.bottom > -4 && wt - h.bottom < 200) rs.push(h);
  }
  if (!rs.length) return null;
  var a = { left: 1e9, top: 1e9, right: -1e9, bottom: -1e9 };
  rs.forEach(function (r) { a.left = Math.min(a.left, r.left); a.top = Math.min(a.top, r.top); a.right = Math.max(a.right, r.right); a.bottom = Math.max(a.bottom, r.bottom); });
  var pad = 22; a.left = Math.max(0, a.left - pad); a.right = Math.min(VW(), a.right + pad); a.top = Math.max(0, a.top - pad); a.bottom = Math.min(VH(), a.bottom + pad, a.top + 460);
  return (a.right - a.left > 60 && a.bottom - a.top > 40) ? a : null;
}
function scanOn(key) {
  scanOff(); if (reduce) return;
  var a = scanArea(key); if (!a) return;
  var box = el('div', 'curio-scan'), beam = el('i'), wd = a.right - a.left; box.setAttribute('aria-hidden', 'true'); box.appendChild(beam);
  box.style.left = px(a.left, 'x'); box.style.top = px(a.top, 'y'); box.style.width = (wd / cal.k) + 'px'; box.style.height = ((a.bottom - a.top) / cal.k) + 'px';
  if (S.x + 44 < (a.left + a.right) / 2) box.className += ' curio-scan-left';
  root.insertBefore(box, root.firstChild); glare = box;
  setTimeout(function () { if (glare === box) glare = null; box.remove(); }, 2300);
}
function scanOff() { if (!glare) return; var b = glare; glare = null; b.style.opacity = '0'; setTimeout(function () { b.remove(); }, 260); }
/* the visitor moved while Curio was thinking: drop it quietly */
function unthink() { scanOff(); set({ think: false }); }

/* ---------- leaving like smoke ----------
   The card is not switched off. A still copy of it breaks up grain by grain, from the far edge towards Curio,
   and each grain that lets go drifts up and thins out. The real card is already closed underneath, so nothing waits for this. */
var puff = null, ghost = null, smokeId = 0;
function stopSmoke() { smokeId += 1; if (ghost) { ghost.remove(); ghost = null; } }
function ghostOf(r) {
  var g = el('div', 'curio-ghost'); g.setAttribute('aria-hidden', 'true'); g.setAttribute('inert', '');
  g.style.left = px(r.left, 'x'); g.style.top = px(r.top, 'y'); g.style.width = (r.width / cal.k) + 'px'; g.style.height = (r.height / cal.k) + 'px';
  var gl = card.querySelector('.curio-glow').cloneNode(false), sh = el('div', 'curio-ghost-sh'), pn = panel.cloneNode(true);
  var sr = pn.querySelector('.curio-sr'); if (sr) sr.remove();
  g.appendChild(gl); g.appendChild(sh); g.appendChild(pn); root.appendChild(g);
  var sc = pn.querySelector('.curio-scroll'); if (sc) sc.scrollTop = scrollEl.scrollTop;
  return { box: g, glow: gl, shade: sh, panel: pn };
}
/* where the ink is on the card: lines of text and the black button. Those grains are dark, the rest are pale */
function inkOf(r) {
  var out = [], tw = d.createTreeWalker(panel, NodeFilter.SHOW_TEXT, null), n, rg = d.createRange(), i;
  while ((n = tw.nextNode())) {
    if (!/\S/.test(n.nodeValue) || n.parentElement.closest('.curio-sr')) continue;
    rg.selectNodeContents(n); var rs = rg.getClientRects();
    for (i = 0; i < rs.length; i++) if (rs[i].width > 1) out.push([rs[i].left - r.left, rs[i].top + rs[i].height * 0.22 - r.top, rs[i].right - r.left, rs[i].bottom - rs[i].height * 0.22 - r.top, 0.34]);
  }
  var br = okBtn.getBoundingClientRect(); if (br.width) out.push([br.left - r.left, br.top - r.top, br.right - r.left, br.bottom - r.top, 0.42]);
  return out;
}
function smoke(how) {
  var r = card.getBoundingClientRect(); if (reduce || !r.width || r.height < 20) return;
  stopSmoke(); var id = smokeId, g = ghostOf(r); ghost = g.box;
  function clear() { if (id === smokeId) stopSmoke(); else g.box.remove(); }
  if (how === 'soft' || !g.box.animate) { g.box.style.transition = 'opacity .45s ease'; void g.box.offsetWidth; g.box.style.opacity = '0'; setTimeout(clear, 480); return; }
  var SWEEP = how === 'quick' ? 800 : 2000, LIFE = how === 'quick' ? 900 : 2000, SPREAD = 0.38;
  var cell = r.height > 240 ? 4 : 3, gw = Math.ceil(r.width / cell), gh = Math.ceil(r.height / cell), FR = how === 'quick' ? 24 : 54;
  /* the far edge goes first, the edge beside Curio last */
  var cur = btn.getBoundingClientRect(), fromRight = (cur.left + cur.right) / 2 < (r.left + r.right) / 2;
  var when = new Float32Array(gw * gh), ink = inkOf(r), grains = [], x, y, i, k;
  var PALE = ['255,185,166', '215,194,255', '169,229,211', '255,227,154', '190,189,182', '190,189,182'];
  for (y = 0; y < gh; y++) for (x = 0; x < gw; x++) {
    var u = fromRight ? 1 - x / gw : x / gw, v = y / gh;
    /* a slow wave in the front, so it does not leave as a straight line */
    var t0 = (u * 0.8 + (1 - v) * 0.2 + 0.05 * Math.sin(v * 7 + u * 5)) * (1 - SPREAD) + Math.random() * SPREAD;
    t0 = Math.min(0.97, Math.max(0, t0)); when[y * gw + x] = t0;
    var px0 = x * cell + 1.5, py0 = y * cell + 1.5, p = 0.05, dark = false;
    for (i = 0; i < ink.length; i++) { k = ink[i]; if (px0 >= k[0] && px0 <= k[2] && py0 >= k[1] && py0 <= k[3]) { p = k[4]; dark = true; break; } }
    if (Math.random() < p) grains.push({ x: px0, y: py0, t: t0 * SWEEP, l: LIFE * (0.6 + Math.random() * 0.4), s: dark ? 0.9 + Math.random() * 0.9 : 1.2 + Math.random() * 1.2, a: dark ? 0.5 : 0.75,
      c: dark ? (Math.random() < 0.35 ? '47,93,70' : '74,76,70') : PALE[(Math.random() * PALE.length) | 0], w: Math.random() * 6.28, d: (0.6 + Math.random() * 0.8) });
  }
  /* the break-up, drawn once as a strip of frames and stepped through as a mask over the copy */
  var strip = d.createElement('canvas'); strip.width = gw; strip.height = gh * FR; var sx = strip.getContext('2d'), im = sx.createImageData(gw, gh * FR), dt = im.data;
  for (var f = 0; f < FR; f++) { var now0 = f / (FR - 1); for (i = 0; i < gw * gh; i++) { var al = 1 - (now0 - when[i]) / 0.05; dt[(f * gw * gh + i) * 4 + 3] = f === FR - 1 ? 0 : Math.max(0, Math.min(1, al)) * 255; } }
  sx.putImageData(im, 0, 0);
  var cv = d.createElement('canvas'), PX = 70, UP = 170, DN = 30, cw = r.width + PX * 2, chh = r.height + UP + DN, dpr = Math.min(2, w.devicePixelRatio || 1);
  cv.className = 'curio-smoke'; cv.setAttribute('aria-hidden', 'true'); cv.width = Math.round(cw * dpr); cv.height = Math.round(chh * dpr);
  cv.style.left = px(r.left - PX, 'x'); cv.style.top = px(r.top - UP, 'y'); cv.style.width = (cw / cal.k) + 'px'; cv.style.height = (chh / cal.k) + 'px';
  var cx = cv.getContext('2d');
  if (!puff) { puff = d.createElement('canvas'); puff.width = puff.height = 128; var pc = puff.getContext('2d'), gr = pc.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(176,176,170,.5)'); gr.addColorStop(0.5, 'rgba(182,182,176,.17)'); gr.addColorStop(1, 'rgba(188,188,182,0)'); pc.fillStyle = gr; pc.fillRect(0, 0, 128, 128); }
  var wisps = [], WN = how === 'quick' ? 6 : 12; for (i = 0; i < WN; i++) { var q = i / (WN - 1); wisps.push({ x: r.width * (fromRight ? 1 - q : q), y: r.height * (0.25 + Math.random() * 0.6), t: q * SWEEP * 0.8, l: LIFE * 1.15, r: 34 + Math.random() * 26, w: Math.random() * 6.28 }); }
  var out = fromRight ? 1 : -1, END = SWEEP + LIFE * 1.2, t1 = 0;
  function start(url) {
    if (id !== smokeId) { g.box.remove(); return; }
    root.appendChild(cv);
    if (url) { var m = 'url("' + url + '")'; ['webkitMask', 'mask'].forEach(function (pfx) { g.panel.style[pfx + 'Image'] = m; g.panel.style[pfx + 'Size'] = '100% ' + (FR * 100) + '%'; g.panel.style[pfx + 'Repeat'] = 'no-repeat'; g.panel.style[pfx + 'Position'] = '0 0'; }); }
    g.shade.style.transition = g.glow.style.transition = 'opacity ' + (SWEEP * 0.7 / 1000) + 's ease'; void g.box.offsetWidth; g.shade.style.opacity = '0'; g.glow.style.opacity = '0';
    if (!url) { g.panel.style.transition = 'opacity ' + (SWEEP / 1000) + 's ease'; g.panel.style.opacity = '0'; }
    w.requestAnimationFrame(function step(ts) {
      if (!t1) t1 = ts; var e = ts - t1, i, o, q, a;
      if (g.box.parentNode) { if (e >= SWEEP) clear(); else if (url) { var fr = Math.min(FR - 1, Math.floor(e / SWEEP * FR)); var pos = '0 ' + (fr / (FR - 1) * 100) + '%'; g.panel.style.webkitMaskPosition = pos; g.panel.style.maskPosition = pos; } }
      cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.clearRect(0, 0, cw, chh);
      for (i = 0; i < wisps.length; i++) { o = wisps[i]; q = (e - o.t) / o.l; if (q <= 0 || q >= 1) continue; a = Math.sin(Math.PI * Math.min(1, q * 1.15)) * 0.3; if (a <= 0) continue; var R = o.r * (0.8 + q * 1.5); cx.globalAlpha = a; cx.drawImage(puff, PX + o.x + out * 16 * q + Math.sin(o.w + q * 3) * 8 - R, UP + o.y - 70 * q - R, R * 2, R * 2); }
      for (i = 0; i < grains.length; i++) {
        o = grains[i]; q = (e - o.t) / o.l; if (q <= 0 || q >= 1) continue;
        var up = q * q * (3 - 2 * q); a = o.a * (1 - q) * Math.min(1, q * 12); var sz = o.s * (1 - q * 0.45);
        cx.globalAlpha = a; cx.fillStyle = 'rgb(' + o.c + ')';
        cx.fillRect(PX + o.x + out * 20 * up * o.d + Math.sin(o.w + o.y * 0.02 + q * 4) * 9 * up, UP + o.y - 78 * up * o.d, sz, sz);
      }
      cx.globalAlpha = 1;
      if (e < END) w.requestAnimationFrame(step); else { cv.remove(); if (g.box.parentNode) clear(); }
    });
  }
  /* the strip has to be ready before it is used, or the copy would blink */
  try { var url = strip.toDataURL(), pi = new Image(); pi.onload = function () { start(url); }; pi.onerror = function () { start(null); }; pi.src = url; } catch (e) { start(null); }
}
/* close what is open. slow: it turns to pixel smoke. quick: the same, over sooner, because the visitor is already moving. soft: a plain fade */
function vanish(how) {
  ['typing'].forEach(function (k) { clearInterval(T[k]); });
  ['askT', 'fade', 'say', 'okT', 'hint', 'hintIn'].forEach(function (k) { clearTimeout(T[k]); });
  if (!S.open) return;
  lastEnd = Date.now();
  if (!S.away && !S.crossing) smoke(how);
  hold = false; if (S.ctx) { spokeAt[S.ctx] = Date.now(); left[S.ctx] = false; }
  var patch = { open: false, pinned: false, nudge: false, think: false, auto: false };
  if (S.phase === 'typing') { patch.phase = 'ready'; patch.typed = S.full; }
  hov.c = false; set(patch);
}
/* the visitor touched Curio: it may speak up by itself again */
function engaged() { ignored = 0; }
/* nothing else is offered until the visitor hovers or presses Curio */
function openCard(pin) {
  engaged(); clearTimeout(T.hint); clearTimeout(T.hintIn); clearTimeout(T.scroll); clearTimeout(T.fade); stopSmoke(); S.think = false;
  if (!S.open) syncNow();
  if (S.ctx) offered[S.ctx] = true;
  if (S.phase === 'typing') { set({ open: true, pinned: pin || S.pinned, small: false, hint: false }); return; }
  freshRows();
  var st = S.ctx && !S.declined[S.ctx] ? nextStep(S.ctx) : null;
  var keep = (S.topic === 'answer' || S.topic === 'exp' || S.topic === 'tip' || S.topic === 'note') && !!S.typed && S.keepCtx === S.ctx;
  /* opened by the visitor before Curio has said its line here: the line first, then the question */
  var nn = keep ? null : nextNote(S.ctx);
  if (nn) { markSaid(nn, S.ctx); keep = true; S.typed = nn.say; S.note = ''; S.topic = 'note'; S.keepCtx = S.ctx; st = !S.declined[S.ctx] ? nextStep(S.ctx) : null; }
  set({ open: true, pinned: pin || S.pinned, small: false, auto: false, nudge: false, hint: false, phase: 'ready', ask: st ? st.ask : null,
    typed: keep ? S.typed : (st ? '' : 'What would you like to see?'), note: keep ? S.note : '', topic: keep ? S.topic : (st ? 'ask' : 'prompt') }, function () { syncNow(); });
  fadeIn(STAY_ANSWER);
}
/* leave this section's question for later and show the general options */
function somethingElse() { engaged(); clearMark(); freshRows(); fadeIn(STAY_ANSWER); set({ nudge: false, ask: null, typed: 'What would you like to see?', note: '', topic: 'prompt', phase: 'ready', pinned: true, auto: false }); }
function closeCard(withHint) {
  if (S.nudge) ignored += 1;
  /* closed by the visitor: Curio does not open by itself again at this place. Twice in a row: not anywhere, until they touch it */
  if (S.ctx) nudged[S.ctx + ':x'] = true;
  vanish('slow'); if (withHint) later('hintIn', function () { showHint(); }, reduce ? 0 : 1100);
}
function toggle() {
  var wasNudge = S.nudge; engaged();
  if (wasNudge && S.open) { if (S.topic === 'note') { openCard(true); return; } S.nudge = false; set({ pinned: true }); return; }
  if (S.open && S.auto && S.phase !== 'typing') { openCard(true); return; }
  if (S.open && S.pinned) { closeCard(false); return; }
  if (S.open) { set({ pinned: true }); return; }
  openCard(true);
}
function hoverIn(which, e) {
  if (e && e.pointerType && e.pointerType !== 'mouse') return;
  hov[which] = true; clearTimeout(T.leave);
  if (S.open || drag || corner()) return;
  later('enter', function () { if ((hov.k || hov.c) && !S.open && !drag) openCard(false); }, 350);
}
function hoverOut(which, e) {
  if (e && e.pointerType && e.pointerType !== 'mouse') return;
  hov[which] = false; clearTimeout(T.enter);
  later('leave', function () { if (!hov.k && !hov.c && S.open && !S.pinned && !S.nudge && S.phase !== 'typing') vanish('soft'); }, 650);
}

/* ---------- drawing the state ---------- */
/* answers that read the page as it is now, so they stay right when the lists change */
function tx(e) { return e ? e.textContent.replace(/\s+/g, ' ').trim() : ''; }
function birdCount() { var n = d.querySelector('.hv-art .tree-n'), b = d.querySelector('.hv-art .tree-best'); return { n: n ? parseInt(n.textContent, 10) || 0 : 0, best: b ? parseInt(b.textContent, 10) || 0 : 0 }; }
function birdWord(n) { return n + (n === 1 ? ' bird' : ' birds'); }
var DYN = {
  tree: function () {
    var c = birdCount();
    return { say: 'It is Amrit\u2019s own ink drawing. ' + (c.n ? 'You have set ' + birdWord(c.n) + ' free so far.' : (coarse ? 'Tap' : 'Click') + ' it and birds fly out.') };
  },
  birds: function () {
    var c = birdCount();
    if (!c.n) return { say: 'None yet. ' + (coarse ? 'Tap' : 'Click') + ' the tree and see.' };
    return { say: birdWord(c.n).replace(/^./, function (x) { return x.toUpperCase(); }) + ' so far.' + (c.best > c.n ? ' Your high score is ' + c.best + '.' : '') };
  },
  essay: function () {
    var c = d.querySelector('#writing a.blog-card'); if (!c) return { say: 'The essays are listed lower on this page.' };
    var t = c.querySelector('.blog-t'), m = c.querySelector('.blog-meta'), rg = null;
    if (t && S.ctx === 'essays') { rg = d.createRange(); rg.selectNodeContents(t); }
    return { say: 'The newest one here is \u201c' + tx(t) + '\u201d. ' + tx(m) + '.', range: rg };
  },
  episodes: function () {
    var eps = d.querySelectorAll('#curiocast .cc-ep .cc-tx'), parts = [];
    for (var i = 0; i < eps.length; i++) { var b = eps[i].querySelector('b'), sp = eps[i].querySelector('span'); if (b) parts.push('\u201c' + tx(b) + '\u201d' + (sp ? ' (' + tx(sp) + ')' : '')); }
    if (!parts.length) return { say: 'The episodes are listed right here.' };
    var last = parts.pop();
    return { say: 'These are here: ' + (parts.length ? parts.join(', ') + ' and ' : '') + last + '.' };
  },
  elsewhere: function () {
    var as = d.querySelectorAll('#rf2 .rf2-l a[target="_blank"]'), names = [], first = null, lastA = null;
    for (var i = 0; i < as.length; i++) { if (/\.pdf$/i.test(as[i].getAttribute('href') || '')) continue; names.push(tx(as[i])); if (!first) first = as[i]; lastA = as[i]; }
    if (!names.length) return { say: 'The links are at the bottom of this page.' };
    var rg = d.createRange(); rg.setStartBefore(first); rg.setEndAfter(lastA);
    var end = names.pop();
    return { say: 'On ' + (names.length ? names.join(', ') + ' and ' : '') + end + '. The links are right here.', range: rg };
  }
};
function shortOf(t, n) { t = t.replace(/\s+/g, ' ').trim(); return t.length > n ? t.slice(0, n - 1).replace(/\s+\S*$/, '') + '\u2026' : t; }
function words(e) { return flat(e).str.trim(); }
/* a paragraph cut into its sentences, each kept exactly as written */
function sentences(t) {
  var out = [], i = 0, re = /[.!?]["\u201d\u2019)]?\s+(?=[A-Z\u201c"(0-9])/g, m;
  while (i < t.length) {
    re.lastIndex = i; var end = t.length;
    while ((m = re.exec(t))) {
      /* not a sentence end: e.g. / i.e. / vs. / an initial */
      if (t.charAt(m.index) === '.' && /(^|[\s(])(e\.g|i\.e|vs|etc|no|[A-Z])\.$/i.test(t.slice(Math.max(0, m.index - 4), m.index + 1))) continue;
      end = m.index + m[0].length; break;
    }
    out.push(t.slice(i, end)); i = end;
  }
  return out;
}
function quoteOf(pe, text) {
  text = text.trim(); var plain = text;
  if (text.length > 280) { plain = text.slice(0, 277); plain = plain.slice(0, plain.lastIndexOf(' ')).replace(/[,;:\u2013\u2014-]$/, ''); text = plain + '\u2026'; }
  return { pe: pe, plain: plain, text: text };
}
/* a place's reading matter as small quotes, in order: a sentence or two each */
function chunksOf(paras, max) {
  var out = [];
  for (var i = 0; i < paras.length && out.length < max; i++) {
    var ss = sentences(words(paras[i])), cur = '';
    for (var k = 0; k < ss.length; k++) {
      if (cur && (cur.length >= 90 || cur.length + ss[k].length > 230)) { out.push(quoteOf(paras[i], cur)); cur = ''; if (out.length >= max) break; }
      cur += ss[k];
    }
    if (cur && out.length < max) out.push(quoteOf(paras[i], cur));
  }
  return out;
}
var HEADSEL = 'h1,h2,h3,h4,.wk-meta';
function isHead(e) { return /^H[1-4]$/.test(e.tagName) || e.classList.contains('wk-meta'); }
/* part of the page's own reading matter, on show, and not in a menu, a footer, a caption, a quote from someone else, or a layer */
function readable(e) {
  if (!e || e.closest('[hidden],nav,footer,figure,blockquote,dialog,button,form,[data-curio],.ov,.lh-ov,[aria-hidden="true"]')) return false;
  var r = e.getBoundingClientRect(); if (!r.width && !r.height) return false;
  var v = vis(e); if (v.hid || v.fx) return false;
  return w.getComputedStyle(e).visibility !== 'hidden';
}
function askAbout(h) { return /[?!.]$/.test(h) ? '\u201c' + h + '\u201d Should I tell you about this part?' : 'Should I tell you about \u201c' + h + '\u201d?'; }
function quoteStep(ask, q) {
  return { ask: ask, dyn: function () { return { say: 'Amrit writes: \u201c' + q.text + '\u201d', range: findRange(q.pe, q.plain) }; } };
}
function listStep(ask, list) {
  return { ask: ask, dyn: function () {
    var names = [], marks = [], lis = list.children, i;
    for (i = 0; i < lis.length && names.length < 6; i++) {
      if (lis[i].tagName !== 'LI') continue;
      /* each item's name: its bold words, or else its first words on show. Only the names are marked on the page */
      var strong = lis[i].querySelector('b,strong,h3,h4,h5,dt'), nm = strong ? words(strong) : '', tw = d.createTreeWalker(lis[i], NodeFilter.SHOW_TEXT, null), n, rg = d.createRange();
      if (nm) rg.selectNodeContents(strong);
      while (!nm && (n = tw.nextNode())) { if (!/\S/.test(n.nodeValue) || n.parentElement.closest('[aria-hidden="true"]')) continue; nm = n.nodeValue.replace(/\s+/g, ' ').trim(); rg.selectNodeContents(n); break; }
      if (nm) { names.push(nm); marks.push(rg); }
    }
    return { say: 'This part lists: ' + names.join('; ') + '.', range: marks[0] || null, more: marks.slice(1) };
  } };
}
function autoConfig() {
  visMap = new Map();
  var nodes = d.body.querySelectorAll(HEADSEL + ',p,ul,ol,li'), heads = [], cur = null, i, e, t;
  for (i = 0; i < nodes.length; i++) {
    e = nodes[i];
    if (isHead(e)) { if (!readable(e)) continue; t = (e.getAttribute('aria-label') || words(e) || tx(e)).replace(/\s+/g, ' ').trim(); if (t.length >= 3) { cur = { el: e, text: t, paras: [], list: null, lvl: /^H/.test(e.tagName) ? +e.tagName.charAt(1) : 2 }; heads.push(cur); } continue; }
    if (!cur) continue;
    if (e.tagName === 'UL' || e.tagName === 'OL') { if (!cur.list && !cur.paras.length && e.children.length >= 2 && readable(e) && !e.closest('li')) cur.list = e; continue; }
    if (e.querySelector('p,li') || !readable(e)) continue;
    /* only running prose is quoted: it ends like a sentence, and is not a row of labels, a diagram step or a link */
    var f = flat(e); t = f.str.trim();
    if (f.glued || t.length < 40 || !/[.!?:]["\u201d\u2019)]?$/.test(t) || /[\u2190-\u21ff\u2197]/.test(t)) continue;
    /* it belongs to the nearest heading before it that shares its block */
    var own = null, lv, hi;
    for (lv = 1; lv <= 3 && !own; lv++) for (hi = heads.length - 1; hi >= Math.max(0, heads.length - 10) && !own; hi--) {
      var box = heads[hi].el; for (var up = 0; up < lv && box; up++) box = box.parentElement;
      if (box && box !== d.body && box.contains(e)) own = heads[hi];
    }
    if (own && own.paras.length < 3) own.paras.push(e);
  }
  heads = heads.filter(function (h) { return h.paras.length > 0 || h.list; });
  /* headings that sit side by side (a row of cards) are one place */
  var places = [], last = null;
  heads.forEach(function (h) {
    var r = h.el.getBoundingClientRect();
    if (last && Math.abs(r.top - last.top) < 8 && r.left > last.left + 20) { last.group.push(h); return; }
    last = { top: r.top, left: r.left, group: [h] }; places.push(last);
  });
  places.forEach(function (pl, ix) {
    var key = 's' + ix, nxt = places[ix + 1], steps = [], first = pl.group[0];
    SEC[key] = { el: first.el, next: nxt ? nxt.group[0].el : null, name: shortOf(first.text, 28), title: shortOf(first.text, 64), main: first.lvl <= 2 || pl.group.length > 1 };
    ORDER.push(key);
    pl.group.forEach(function (h, gi) {
      var about = askAbout(shortOf(h.text, 64));
      /* a list whose rows carry a line of text each is still read as a list */
      var inList = h.list && h.paras.length && h.paras.every(function (pe) { return h.list.contains(pe); });
      if (h.paras.length && !inList) chunksOf(h.paras, pl.group.length > 1 ? 1 : 3).forEach(function (q, k) { steps.push(quoteStep(k === 0 ? about : 'Should I go on?', q)); });
      else steps.push(listStep(about, h.list));
    });
    if (nxt) steps.push({ ask: 'Next is \u201c' + shortOf(nxt.group[0].text, 64) + '\u201d. Should I take you there?', jumpTo: 's' + (ix + 1) });
    STEPS[key] = steps;
  });
  var md = d.querySelector('meta[name="description"]'); AUTO.desc = md ? (md.getAttribute('content') || '').replace(/\s+/g, ' ').trim() : '';
  return ORDER.length > 0;
}
/* the page's own email link, read when asked so it is never written into this script */
function mailLink() {
  var as = d.querySelectorAll('a[href^="mailto:"],a[href*="email-protection"]');
  for (var i = 0; i < as.length; i++) { var r = as[i].getBoundingClientRect(), t = tx(as[i]); if ((r.width || r.height) && /@/.test(t) && !/\[email/.test(t)) return as[i]; }
  return null;
}
function sayHere(text, range, target) {
  clearTimeout(T.say); clearTimeout(T.fade); clearMark(); ledUntil = Date.now() + 6000;
  if (target) target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
  set({ ask: null, pinned: true, open: true, small: false });
  var tries = 0;
  later('say', function arrive() {
    /* wait until the page has brought the words onto the screen (a long way down can take a moment) */
    if (target && tries < 14) { var r = target.getBoundingClientRect(), vh = VH(); if (r.top < 40 || r.bottom > vh - 40) { tries += 1; if (tries === 9) target.scrollIntoView({ behavior: 'auto', block: 'center' }); later('say', arrive, 250); return; } }
    if (range) setMark(range, '*'); syncNow(); type(text, 'answer');
  }, target ? (reduce ? 80 : 900) : 0);
}
/* leaving for another page: Curio says where it is going, then goes */
function go(url, label) { clearMark(); set({ ask: null, pinned: true }); type('Opening ' + label + '.', 'answer'); later('go', function () { leaving(); w.location.href = url; }, reduce ? 300 : 1300); }
/* a note left for the next page: the visitor is moving inside the site, not arriving */
function leaving() { try { w.sessionStorage.setItem('curioNav', String(Date.now())); } catch (e) {} }
function arrived() {
  var nav = '', fresh = false, ref = '';
  try { var en = w.performance && performance.getEntriesByType ? performance.getEntriesByType('navigation')[0] : null; nav = en ? en.type : ''; } catch (e) {}
  try { fresh = Date.now() - (+w.sessionStorage.getItem('curioNav') || 0) < 20000; w.sessionStorage.removeItem('curioNav'); } catch (e) {}
  try { ref = d.referrer ? new URL(d.referrer).origin : ''; } catch (e) {}
  if (nav === 'reload') return true;
  if (nav === 'back_forward' || fresh) return false;
  return ref !== w.location.origin;
}
var asked = {}, rot = 0, curRows = null;
function poolKey(ctx) { return ctx === 'essays' ? 'writing' : ctx; }
function nextMore(ctx) {
  var base = poolKey(ctx), p = MORE[base] || [];
  for (var i = 0; i < p.length; i++) {
    var j = (rot + i) % p.length, it = p[j];
    if (asked[base + ':' + j]) continue;
    /* some questions only make sense before, or after, the visitor has clicked the tree */
    if (it.when && (it.when === 'flown') !== (birdCount().n > 0)) continue;
    return { item: it, key: base + ':' + j };
  }
  return null;
}
function askMore(ctx, m) {
  var it = m.item, text = it.say, range = null;
  asked[m.key] = true;
  if (it.dyn) { var r = DYN[it.dyn](); text = r.say; range = r.range || null; }
  else if (it.mark || it.link) range = markFor(ctx, it);
  if (it.open) { var a = d.querySelector(it.open); if (a) w.open(a.href, '_blank', 'noopener'); }
  var note = it.from ? 'From the ' + it.from + '.' : '';
  function say() { type(text, 'answer', note); }
  clearTimeout(T.say);
  if (range) setMark(range, ctx); else clearMark();
  if (ctx) offered[ctx] = true;
  set({ ask: null, pinned: true }, function () { if (syncNow()) later('say', say, FAST); else say(); });
}
/* three options: one about the place Curio is at, two that are always useful. Each time they are shown they turn over a little. */
function freshRows() {
  rot += 1;
  var ctx = S.ctx, rows = [], m = (HOME && ctx) ? nextMore(ctx) : null;
  if (m) rows.push([m.item.q, function () { askMore(ctx, m); }]);
  var st = [];
  if (!HOME) {
    /* one option about this page (another part of it), then the ones that are always useful */
    var others = ORDER.filter(function (k) { return k !== ctx && SEC[k].main; }); if (!others.length) others = ORDER.filter(function (k) { return k !== ctx; });
    if (others.length) { var tk = others[rot % others.length]; rows.push(['Take me to \u201c' + shortOf(SEC[tk].title, 40) + '\u201d', function () { jump(tk, ''); }]); }
    if (AUTO.desc) st.push(['What is this page about?', function () { clearMark(); set({ ask: null, pinned: true }); type(AUTO.desc, 'answer'); }]);
    st.push(['Who is Amrit?', function () { go('index.html#curio=top', 'the home page'); }]);
    if (!/(^|\/)work\.html$/.test(w.location.pathname)) st.push(['Show me the work', function () { go('work.html', 'the Work page'); }]);
    st.push(['How do I reach him?', function () { var a = mailLink(); if (!a) { go('index.html#curio=contact', 'the home page'); return; } var rg = d.createRange(); rg.selectNodeContents(a); sayHere('Email ' + tx(a) + '.', rg, a); }]);
  } else {
    if (ctx !== 'top') st.push(['Who is Amrit?', function () { jump('top', ''); }]);
    if (ctx !== 'work') st.push(['Show me the work', function () { jump('work', ''); }]);
    if (ctx !== 'talks') st.push(['Has Amrit given any talks?', function () { jump('talks', 'Yes. '); }]);
    if (ctx !== 'contact') st.push(['How do I reach him?', function () { jump('contact', ''); }]);
  }
  var need = 3 - rows.length, picked = [];
  for (var i = 0; i < st.length && picked.length < need; i++) picked.push((rot + i) % st.length);
  picked.sort(function (a, b) { return a - b; });
  picked.forEach(function (ix) { rows.push(st[ix]); });
  curRows = rows;
}
var rowsKey = '';
function render() {
  if (!mounted) return;
  var vw = VW(), vh = VH(), ready = S.phase === 'ready', crn = corner();
  var cmp = compact(), size = cmp ? 50 : ((S.small || crn) ? 64 : 88);
  root.classList.toggle('curio-compact', cmp); root.style.setProperty('--lift', S.lift + 'px'); root.style.setProperty('--side', sideGap() + 'px');
  /* Curio. On phones and tablets the stylesheet pins it to the corner, so it stays put while the browser's bars come and go */
  btn.style.left = cmp ? '' : px(S.x, 'x'); btn.style.top = cmp ? '' : px(S.y, 'y');
  var glide = (S.fly / 1000) + 's cubic-bezier(.45,.05,.2,1)';
  btn.style.transition = cmp ? '' : (S.flying ? 'left ' + glide + ', top ' + glide + ', opacity .3s ease' : 'opacity .3s ease');
  btn.style.cursor = cmp ? 'pointer' : (S.dragging ? 'grabbing' : 'grab');
  btn.style.opacity = S.away ? '0' : '1'; btn.style.pointerEvents = S.away ? 'none' : 'auto'; btn.tabIndex = S.away ? -1 : 0;
  btn.setAttribute('aria-expanded', S.open ? 'true' : 'false');
  bob.className = 'curio-body' + ((S.dragging || S.flying) ? '' : ' curio-bob') + (S.think ? ' curio-think' : '') + (size === 64 ? ' curio-sm' : '');
  img.style.width = size + 'px';
  shade.className = 'curio-shade' + ((S.dragging || S.flying) ? '' : ' curio-shade-bob'); shade.style.width = Math.round(size * 0.54) + 'px';
  /* the label */
  var showH = !S.open && !S.small && !S.dragging;
  hintEl.style.display = showH ? '' : 'none'; hintEl.textContent = S.hintText;
  hintEl.style.opacity = S.hint ? '1' : '0'; hintEl.style.pointerEvents = S.hint ? 'auto' : 'none';
  hintEl.setAttribute('data-pos', crn ? 'corner' : ((S.side === 'right' || S.beside) ? 'right' : 'left'));
  /* the card */
  /* what Curio opens by itself arrives slowly; what the visitor opens is there at once */
  if (S.open && card.hidden) { card.classList.toggle('curio-slow', S.nudge || S.auto); openY = w.scrollY; }
  card.hidden = !S.open || S.away;
  if (S.open && !S.away) {
    whereSub.textContent = (S.ctx && SEC[S.ctx] && SEC[S.ctx].name) ? ' \u00b7 ' + SEC[S.ctx].name : '';
    var hasText = !!S.typed || S.phase === 'typing';
    textP.style.display = hasText ? '' : 'none'; textSpan.textContent = S.typed; caret.style.display = S.phase === 'typing' ? '' : 'none';
    noteP.style.display = (ready && S.note) ? '' : 'none'; noteP.textContent = S.note;
    if (S.phase !== 'typing') { var srT = (S.typed || '') + (S.note ? ' ' + S.note : '') + (S.ask ? ' ' + S.ask : ''); if (srSpan.textContent !== srT) srSpan.textContent = srT; }
    expEl.style.display = (S.topic === 'exp' && ready) ? '' : 'none';
    var showOffer = ready && !!S.ask, showRows = ready && !S.ask && !S.auto && !(S.topic === 'note' && S.nudge), showCta = ready && S.topic === 'note' && S.nudge && !!S.cta && !!S.cta.cta;
    ctaA.style.display = showCta ? '' : 'none';
    if (showCta) { ctaT.textContent = S.cta.cta; ctaA.href = S.cta.href || '#'; if (S.cta.blank) { ctaA.target = '_blank'; ctaA.rel = 'noopener'; } else { ctaA.removeAttribute('target'); ctaA.removeAttribute('rel'); } }
    offer.style.opacity = S.think ? '.45' : '1';
    askP.style.display = showOffer ? '' : 'none'; askP.textContent = S.ask || '';
    offer.style.display = showOffer ? '' : 'none';
    rowsWrap.style.display = showRows ? '' : 'none';
    if (showRows) {
      if (!curRows) freshRows();
      var rows = curRows, key = rows.map(function (r) { return r[0]; }).join('|');
      if (key !== rowsKey) {
        rowsKey = key; rowsEl.textContent = '';
        rows.forEach(function (r) { var b = el('button', 'curio-row'); b.type = 'button'; b.appendChild(el('span', null, r[0])); var arrow = el('span', null, '\u2192'); arrow.setAttribute('aria-hidden', 'true'); b.appendChild(arrow); b.addEventListener('click', r[1]); rowsEl.appendChild(b); });
      }
    }
    card.style.opacity = S.crossing ? '0' : '1'; card.style.pointerEvents = S.crossing ? 'none' : 'auto';
    if (cmp) { card.style.left = card.style.top = card.style.width = card.style.transition = scrollEl.style.maxHeight = ''; return; }
    /* where the card goes: beside Curio in the margin, never on the page's text or pictures if any clear spot exists */
    var cw = Math.min(S.dragging ? 300 : S.cw, vw - 16); card.style.width = (cw / cal.k) + 'px';
    if (!HOME) scrollEl.style.maxHeight = ((cardRoom(cw) - 150) / cal.k) + 'px';
    var ch = card.getBoundingClientRect().height || 120, plan = ch;
    if (S.phase === 'typing') {
      textSpan.textContent = S.full; plan = card.getBoundingClientRect().height || ch; textSpan.textContent = S.typed;
      if (!S.auto) plan += (S.ctx && STEPS[S.ctx] && nextStep(S.ctx)) ? 96 : 196;
    }
    /* places to try, best first. Each is [x, edge, kind]: kind 0 = the card's top sits at edge, kind 1 = its bottom does */
    var low = S.y > vh * 0.5, rightSide = (S.side === 'right' || S.beside), cands = [], xs, es, a, c2;
    if (S.dragging) { xs = [S.x + 396 <= vw - 12 ? S.x + 96 : S.x - 308]; es = low ? [[S.y + 94, 1], [S.y - 6, 0]] : [[S.y - 6, 0], [S.y + 94, 1]]; }
    else if (S.layout === 'side') { xs = [rightSide ? S.x + 96 : S.x - cw - 8]; es = low ? [[S.y + 94, 1], [S.y - 6, 0]] : [[S.y - 6, 0], [S.y + 94, 1]]; }
    else if (S.layout === 'stack') { xs = rightSide ? [S.x, vw - cw - 8] : [S.x + 88 - cw, 8]; es = low ? [[S.y - 8, 1], [S.y + 96, 0]] : [[S.y + 96, 0], [S.y - 8, 1]]; }
    else { xs = [vw - cw - 8]; es = [[S.y + 16, 1]]; }
    for (a = 0; a < xs.length; a++) for (c2 = 0; c2 < es.length; c2++) cands.push([Math.min(Math.max(8, xs[a]), Math.max(8, vw - cw - 8)), es[c2][0], es[c2][1]]);
    var pick = null, c, top;
    for (c = 0; c < cands.length && !pick; c++) { top = cands[c][2] ? cands[c][1] - plan : cands[c][1]; if (top >= 8 && top + plan <= vh - 8 && (S.dragging || free(boxAt(cands[c][0], top, cw, plan)))) pick = cands[c]; }
    for (c = 0; c < cands.length && !pick; c++) { top = cands[c][2] ? cands[c][1] - plan : cands[c][1]; if (top >= 8 && top + plan <= vh - 8) pick = cands[c]; }
    if (!pick) pick = cands[0];
    var x = pick[0], y = pick[2] ? pick[1] - ch : pick[1];
    y = Math.min(Math.max(8, y), Math.max(8, vh - ch - 8));
    card.style.left = px(x, 'x'); card.style.top = px(y, 'y');
    card.style.transition = (S.crossing || reduce) ? 'none' : (S.flying ? 'left ' + glide + ', top ' + glide + ', opacity .25s ease' : 'opacity .25s ease');
  }
}

/* ---------- events ---------- */
function onMove(e) {
  if (!drag || compact()) return;
  if (Math.abs(e.clientX - drag.sx) + Math.abs(e.clientY - drag.sy) > 4) drag.moved = true;
  if (!drag.moved) return;
  var vw = VW(), vh = VH();
  set({ x: Math.min(Math.max(8, e.clientX - drag.dx), vw - 96), y: Math.min(Math.max(8, e.clientY - drag.dy), vh - 96), dragging: true, flying: false, hint: false });
}
function onUp() {
  if (!drag) return;
  var moved = drag.moved; drag = null;
  if (!moved) { set({ dragging: false }); toggle(); return; }
  /* a drag picks Curio's home side */
  var col = colRect(), cx = S.x + 44, side = col && cx < (col.left + col.right) / 2 ? 'left' : 'right';
  set({ dragging: false, side: side, home: side, homeY: S.y }, function () { sync(); });
}
function onScroll(e) {
  if (e && e.target && e.target.nodeType === 1 && e.target.closest && e.target.closest('#curio-root')) return;
  idleFrom = Date.now(); boxesCache = null;
  if (hlRange && !nativeHL) drawMark();
  if (S.think && !S.open) unthink();
  if (compact() && S.open) { if (led()) openY = w.scrollY; else if (Math.abs(w.scrollY - openY) > (S.nudge && !S.pinned ? 60 : 120)) vanish('quick'); }
  /* look, a few times a second: once the visitor has left the place, what was open there goes */
  var now = Date.now();
  if (S.open && !hold && !led() && !helloOn() && now - lastLook > 140) { lastLook = now; if (placeNow().best !== S.ctx) vanish('quick'); }
  /* come over only when they have settled. If Curio is standing on something, it steps aside first */
  later('scroll', function () {
    if (compact()) { sync(); return; }
    if (!S.small && !corner() && !S.away && !free(boxAt(S.x - 6, S.y - 10, 100, 104))) { syncNow(); return; }
    later('scroll', function () { sync(); }, SETTLE - 380);
  }, 380);
}
function mount() {
  d.body.appendChild(vpEl); d.body.appendChild(root);
  if (!HOME) {
    calibrate();
    if (!autoConfig()) {
      /* nothing to read yet: try once more when the page has finished loading */
      root.style.display = 'none';
      if (!retried && d.readyState !== 'complete') { retried = true; w.addEventListener('load', function () { root.style.display = ''; mount(); }); }
      return;
    }
    autoCol();
    /* pictures and fonts arriving change where the content ends: measure again */
    w.addEventListener('load', function () { later('col', function () { autoCol(); boxesCache = null; sync(); }, 400); });
  }
  mounted = true; calibrate();
  btn.addEventListener('pointerdown', function (e) { if (e.button) return; e.preventDefault(); drag = { dx: e.clientX - S.x, dy: e.clientY - S.y, sx: e.clientX, sy: e.clientY, moved: false }; });
  btn.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
  btn.addEventListener('pointerenter', function (e) { hoverIn('k', e); }); btn.addEventListener('pointerleave', function (e) { hoverOut('k', e); });
  card.addEventListener('pointerenter', function (e) { hoverIn('c', e); }); card.addEventListener('pointerleave', function (e) { hoverOut('c', e); });
  closeBtn.addEventListener('click', function () { closeCard(true); });
  ctaA.addEventListener('click', followNote);
  okBtn.addEventListener('click', ok); noBtn.addEventListener('click', notNow); moreBtn.addEventListener('click', somethingElse); browseBtn.addEventListener('click', browse);
  turnBtn.addEventListener('click', function () { freshRows(); render(); });
  w.addEventListener('pointermove', onMove); w.addEventListener('pointerup', onUp); w.addEventListener('pointercancel', function () { if (drag) { drag = null; set({ dragging: false }, function () { sync(); }); } });
  d.addEventListener('scroll', onScroll, true);
  w.addEventListener('resize', function () { clearMark(); if (!HOME) autoCol(); onScroll(); });
  d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && S.open) { closeCard(true); } });
  /* the visitor found the tree themselves: no need to point at it */
  d.addEventListener('click', function (e) {
    var t = e.target; if (!t || !t.closest || !t.closest('.hv-art')) return;
    treeSaid = true; clearTimeout(T.tip); treeClick = Date.now(); idleFrom = treeClick;
    if (S.open && (S.auto || S.nudge) && !S.pinned) vanish('soft');
    if (S.think) unthink();
    syncNow(); later('play', function () { idleFrom = Date.now(); sync(); }, 7200);
  }, true);
  /* a press anywhere on the page is the visitor doing something: the stillness clock starts again */
  d.addEventListener('pointerdown', function (e) { var t = e.target; if (t && t.closest && !t.closest('#curio-root')) { idleFrom = Date.now(); if (S.think && !S.open) unthink(); } }, true);
  d.addEventListener('keydown', function () { idleFrom = Date.now(); }, true);
  d.addEventListener('click', function () { if (corner()) later('ck', function () { sync(); }, 500); }, true);
  later('s1', function () { sync(); }, 300); later('s2', function () { sync(); }, 1200);
  var seen = false; try { seen = w.sessionStorage.getItem('curioHi') === '1'; } catch (e) {}
  /* Curio greets whoever arrives: a first visit, a typed address, a link from somewhere else, a reload.
     It does not greet again when the visitor only moved between the site's own pages, or came back with the Back button */
  if (seen && arrived()) seen = false;
  d.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (a && a.origin === w.location.origin && a.target !== '_blank' && (a.pathname !== w.location.pathname || a.search !== w.location.search)) leaving();
  }, true);
  var hm = /[#&]curio=([a-z ]+)/.exec(decodeURIComponent(w.location.hash || ''));
  if (HOME && hm && SEC[hm[1]] && !off()) {
    seen = true;
    later('hash', function () { try { w.history.replaceState(null, '', w.location.pathname + w.location.search); } catch (e) {} jump(hm[1], ''); }, 900);
  }
  later('intro', function hello() {
    /* not while the visitor is still scrolling */
    if (Date.now() - idleFrom < 700) { later('intro', hello, 300); return; }
    introSaid = true; introAt = Date.now(); sync();
    if (S.open || off() || S.away) return;
    try { w.sessionStorage.setItem('curioHi', '1'); } catch (e) {}
    if (corner() && !(cramped && !phone() && !seen && cardClear())) showHint(seen ? null : SHORT);
    else if (!seen) type(FULL, 'intro');
    else if (!canOffer(S.ctx)) showHint();
  }, 2600);
  /* what Curio does without being asked, once the visitor has settled at a place it has not spoken at: it thinks (the ball glows), then offers one thing.
     At the tree that is the line about the birds; anywhere else, its question for the place */
  setInterval(function () {
    var now = Date.now();
    /* a film or a lightbox opening (or closing) on another page: step aside (or come back) straight away */
    if ((!HOME || compact()) && !off()) { var cv = covered() || (compact() && !S.open && phoneLift() < 0); if (cv !== lastCov) { lastCov = cv; sync(); } }
    if (S.open || S.phase === 'typing' || drag || jumping || overlayOpen()) { idleFrom = now; return; }
    if (off() || !introSaid || S.small || S.away || (corner() && !compact()) || S.flying || d.hidden) { if (S.think) unthink(); return; }
    /* back at a place where everything has been said: only the small label, to show it is there */
    if (!S.think && !S.open && !compact() && S.ctx && (!offered[S.ctx] || (left[S.ctx] && now - (spokeAt[S.ctx] || 0) > BACK_MS)) && now - idleFrom > THINK_AT && now - introAt > 1500 && ignored < 2 && !nudged[S.ctx + ':x'] && !S.declined[S.ctx] && !nextNote(S.ctx)) { offered[S.ctx] = true; spokeAt[S.ctx] = now; left[S.ctx] = false; showHint(); return; }
    if ((!S.think && now - lastEnd < GAP_MS) || now - idleFrom < THINK_AT || now - introAt < (compact() ? 6500 : 1500) || !canOffer(S.ctx)) { if (S.think) unthink(); return; }
    if (HOME && S.ctx === 'tree' && !treeSaid && !compact()) {
      var r = treeRect(); if (!r || !r.height) return;
      var vh = VH(), seenH = Math.min(r.bottom, vh) - Math.max(r.top, 0);
      if (seenH < r.height * 0.7) return;
    }
    if (!S.think) { thinkFrom = now; set({ think: true, hint: false }); if (!phone() && !offered[S.ctx] && (!cramped || cardClear())) scanOn(S.ctx); return; }
    if (now - thinkFrom < (reduce ? 300 : THINK)) return;
    offered[S.ctx] = true; left[S.ctx] = false; spokeAt[S.ctx] = now;
    /* on a phone the glow is all: it has something here, and waits to be tapped */
    if (compact() && (phone() || !cardClear())) { set({ think: false }); return; }
    if (HOME && S.ctx === 'tree' && !treeSaid) { treeSaid = true; type(TREE_TIP, 'tip'); return; }
    var nt = nextNote(S.ctx); if (!nt) { set({ think: false }); return; }
    sayNote(nt);
  }, 200);
  render();
}
/* for the test scripts only: nothing on the site sets this */
if (w.__curioTest === true) w.__curioTest = { S: S, SEC: SEC, ORDER: ORDER, STEPS: STEPS, AUTO: AUTO, note: function (c) { return nextNote(c); }, said: said, NOTES: NOTES, col: colRect, boxes: function () { boxesCache = null; return boxes(); } };
if (HOME) { if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', mount); else mount(); }
else {
  /* other pages are read once they have finished loading (or after 4 seconds, whichever comes first), so nothing is missed */
  var started = false, start = function () { if (started) return; started = true; setTimeout(mount, 120); };
  if (d.readyState === 'complete') start(); else { w.addEventListener('load', start); setTimeout(start, 4000); }
}
})();
