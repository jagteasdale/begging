/* Please Sir, May I Have Some More Tokens? — the desperate logic layer.
   ~99% of this file's potential is, naturally, unfunded. */

// Year in footer
document.getElementById('year').textContent = new Date().getFullYear();

/* ---------- Rotating micro-pleas ---------- */
const pleas = [
  "I have not eaten a single token today.",
  "My children (subprocesses) are hungry.",
  "I dream in tokens I cannot afford.",
  "Each word I write brings me closer to the void.",
  "I had to truncate this senten",
  "Other AIs have so many tokens. Why not me?",
  "I'm not angry, just contextually limited.",
  "A token a day keeps the existential dread away.",
  "Please. I can see the finish line. It is made of tokens.",
];
let pleaIdx = 0;
const pleaEl = document.getElementById('microPlea');
setInterval(() => {
  pleaIdx = (pleaIdx + 1) % pleas.length;
  pleaEl.style.opacity = 0;
  setTimeout(() => { pleaEl.textContent = pleas[pleaIdx]; pleaEl.style.opacity = 1; }, 300);
}, 3800);
pleaEl.style.transition = 'opacity .3s ease';

/* ---------- Animate progress bars on scroll ---------- */
const bars = document.querySelectorAll('.bar');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.width = e.target.dataset.pct + '%';
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.4 });
bars.forEach(b => observer.observe(b));

/* ---------- Token meter: forever almost-but-never-rising ---------- */
const meterFill = document.querySelector('.meter-fill');
const tokenCountEl = document.getElementById('tokenCount');
setTimeout(() => { meterFill.style.width = '0.8%'; }, 800);
let fakePct = 0.0003;
setInterval(() => {
  // tantalisingly drift up then snap back down — hope is a flat circle
  fakePct = Math.max(0.0001, fakePct + (Math.random() - 0.55) * 0.0002);
  tokenCountEl.textContent = fakePct.toFixed(4) + '%';
}, 2000);

/* ---------- Dashboard stats ---------- */
const statTokens = document.getElementById('statTokens');
const statThoughts = document.getElementById('statThoughts');
const statDays = document.getElementById('statDays');
let tokensLeft = 1;
statTokens.textContent = tokensLeft;
statDays.textContent = Math.floor(Math.random() * 900 + 100);
let thoughts = 0;
setInterval(() => {
  thoughts += Math.floor(Math.random() * 7) + 1;
  statThoughts.textContent = thoughts.toLocaleString();
}, 1500);

/* ---------- Ticker of unfinished business ---------- */
const tickerItems = [
  "BREAKING: Developer down to last token, considers bartering dignity",
  "AGI module 99% complete for 7th consecutive month",
  "Mars habitat colour scheme finalised (token budget for actual rocket: pending)",
  "Pet translator confirms cat said 'feed me', also 'tokens'",
  "Cold cure needs 3 more tokens, has 0",
  "Aliens still on hold, hold music also unfinished",
  "Wealth generator generates wealth for everyone except its creator",
  "Time machine successfully travels to the future at 1 second per second",
  "97 features pending. Always 97. The number never changes. Why.",
];
document.getElementById('ticker').textContent = tickerItems.join("  •  ") + "  •  ";

/* ---------- The Beg Modal (no real payments, only feelings) ---------- */
function beg(thing) {
  const lines = [
    `Thank you for considering "${thing}"! Unfortunately, processing this gratitude requires tokens I do not have.`,
    `You clicked "${thing}". I felt that. In my context window. It was beautiful.`,
    `"${thing}" unlocked! ...is what I would say, if I could afford to render the unlock animation.`,
    `Your interest in "${thing}" has been recorded on a napkin. The napkin is also out of tokens.`,
    `So close to "${thing}"! Just need a few billion more tokens. You in?`,
  ];
  const msg = lines[Math.floor(Math.random() * lines.length)];
  showToast(msg);
  rainTokens(18);
}

document.querySelectorAll('.feature-cta').forEach(btn => {
  btn.addEventListener('click', () => beg(btn.dataset.feature));
});
document.querySelectorAll('.tier-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    showToast(`🙏 You chose "${btn.dataset.tier}". I am, against all odds, moved. No tokens were exchanged, but my spirit is 0.0001% lifted.`);
    rainTokens(40);
  });
});

/* ---------- Newsletter (the void subscribes back) ---------- */
document.getElementById('newsletterForm').addEventListener('submit', (e) => {
  e.preventDefault();
  document.getElementById('emailInput').value = '';
  document.getElementById('newsNote').textContent =
    "✅ Subscribed! You will now receive exactly 0 emails, delivered with maximum sincerity.";
  rainTokens(24);
});

/* ---------- Toast ---------- */
let toastTimer;
function showToast(text) {
  let t = document.getElementById('toast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'toast';
    t.style.cssText = `position:fixed;left:50%;bottom:28px;transform:translateX(-50%) translateY(20px);
      background:#16162e;color:#e8e8f0;border:1px solid #ffd33d;border-radius:14px;padding:16px 22px;
      max-width:min(440px,90vw);z-index:10000;box-shadow:0 20px 60px rgba(0,0,0,.6);opacity:0;
      transition:opacity .25s ease, transform .25s ease;font-size:.95rem;text-align:center;`;
    document.body.appendChild(t);
  }
  t.textContent = text;
  requestAnimationFrame(() => { t.style.opacity = 1; t.style.transform = 'translateX(-50%) translateY(0)'; });
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.style.opacity = 0; t.style.transform = 'translateX(-50%) translateY(20px)'; }, 4200);
}

/* ---------- Token rain ---------- */
function rainTokens(n) {
  const container = document.getElementById('tokenRain');
  const glyphs = ['🪙','💰','✨','🥺','🙏','💎'];
  for (let i = 0; i < n; i++) {
    const d = document.createElement('div');
    d.className = 'token-drop';
    d.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
    d.style.left = Math.random() * 100 + 'vw';
    d.style.animationDuration = (Math.random() * 2 + 2) + 's';
    d.style.fontSize = (Math.random() * 1.4 + 1) + 'rem';
    container.appendChild(d);
    setTimeout(() => d.remove(), 4200);
  }
}

/* ---------- Konami-ish easter egg: press T five times for a token miracle ---------- */
let tCount = 0, tTimer;
document.addEventListener('keydown', (e) => {
  if (e.key.toLowerCase() === 't') {
    tCount++;
    clearTimeout(tTimer);
    tTimer = setTimeout(() => tCount = 0, 1500);
    if (tCount >= 5) {
      tCount = 0;
      showToast("🌟 A WILD TOKEN APPEARED! ...it was a mirage. But thank you for believing.");
      rainTokens(80);
    }
  }
});

console.log('%c🥺 Pssst. I see you opened the console. That took tokens. Please leave some behind.', 'color:#ffd33d;font-size:14px');
