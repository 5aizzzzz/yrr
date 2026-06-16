/* ===========================
   STARS
   =========================== */
(function initStars() {
  const canvas = document.getElementById('starCanvas');
  const ctx = canvas.getContext('2d');
  let stars = [];
  let W, H;

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
    buildStars();
  }

  function buildStars() {
    stars = [];
    const count = Math.floor((W * H) / 3000);
    for (let i = 0; i < count; i++) {
      stars.push({
        x:     Math.random() * W,
        y:     Math.random() * H,
        r:     Math.random() * 1.5 + 0.3,
        alpha: Math.random(),
        speed: Math.random() * 0.008 + 0.003,
        phase: Math.random() * Math.PI * 2,
      });
    }
  }

  let raf;
  function draw(t) {
    ctx.clearRect(0, 0, W, H);
    stars.forEach(s => {
      s.phase += s.speed;
      const a = 0.2 + 0.8 * (0.5 + 0.5 * Math.sin(s.phase));
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${a})`;
      ctx.fill();
    });
    raf = requestAnimationFrame(draw);
  }

  window.addEventListener('resize', resize);
  resize();
  draw();
})();


/* ===========================
   BUTTERFLIES
   =========================== */
(function initButterflies() {
  const container = document.getElementById('butterflies');
  const COLORS = ['#e05a8a', '#c77dff', '#f4a0bf', '#b39ddb', '#ff9dc6'];
  const COUNT = 7;

  function makeSVG(color) {
    return `<svg viewBox="0 0 40 30" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="10" cy="10" rx="10" ry="7"  fill="${color}" opacity="0.75"/>
      <ellipse cx="30" cy="10" rx="10" ry="7"  fill="${color}" opacity="0.75"/>
      <ellipse cx="8"  cy="20" rx="7"  ry="5"  fill="${color}" opacity="0.55"/>
      <ellipse cx="32" cy="20" rx="7"  ry="5"  fill="${color}" opacity="0.55"/>
      <line x1="20" y1="2" x2="20" y2="28" stroke="${color}" stroke-width="1.5" opacity="0.6"/>
    </svg>`;
  }

  function spawn() {
    const el = document.createElement('div');
    el.className = 'butterfly';
    const color = COLORS[Math.floor(Math.random() * COLORS.length)];
    el.innerHTML = makeSVG(color);

    // Random start position along edges
    const edge = Math.floor(Math.random() * 4);
    let sx, sy;
    if (edge === 0) { sx = Math.random() * 100; sy = -5; }
    else if (edge === 1) { sx = 105; sy = Math.random() * 100; }
    else if (edge === 2) { sx = Math.random() * 100; sy = 105; }
    else { sx = -5; sy = Math.random() * 100; }

    el.style.left = sx + 'vw';
    el.style.top  = sy + 'vh';

    // Target: random point on screen
    const tx = (Math.random() - 0.5) * 90;
    const ty = (Math.random() - 0.5) * 90;
    const rot = (Math.random() - 0.5) * 60;
    const duration = 14 + Math.random() * 18;
    const delay    = Math.random() * 6;

    el.style.setProperty('--tx', tx + 'vw');
    el.style.setProperty('--ty', ty + 'vh');
    el.style.setProperty('--rot', rot + 'deg');
    el.style.animationDuration  = duration + 's';
    el.style.animationDelay     = delay + 's';

    container.appendChild(el);

    // Remove & respawn after animation ends
    setTimeout(() => {
      el.remove();
      spawn();
    }, (duration + delay) * 1000 + 500);
  }

  for (let i = 0; i < COUNT; i++) {
    spawn();
  }
})();


/* ===========================
   TYPEWRITER UTILITY
   =========================== */
function typewrite(element, text, speed, onDone) {
  element.textContent = '';
  element.classList.remove('done');
  let i = 0;

  function tick() {
    if (i < text.length) {
      element.textContent += text[i];
      i++;

      // Auto-scroll inside letter body
      const letterBody = document.querySelector('.letter-body');
      if (letterBody) letterBody.scrollTop = letterBody.scrollHeight;

      const ch = text[i - 1];
      const pause = (ch === '.' || ch === '!' || ch === '?') ? speed * 12
                  : ch === ',' ? speed * 6
                  : ch === '\n' ? speed * 4
                  : speed;
      setTimeout(tick, pause);
    } else {
      element.classList.add('done');
      if (typeof onDone === 'function') onDone();
    }
  }

  tick();
}


/* ===========================
   PAGE TEXT DATA
   =========================== */
const TYPEWRITER_3 = `I'm sorry.\n\nNot because I'm trying to end the fight.\n\nBut because I've had time to think.\n\nAnd I understand why you're hurt.`;

const TYPEWRITER_5 = `Hanu,\n\nI've been thinking a lot about everything, and I wanted to say this properly.\n\nI'm sorry for my mistakes and for the ways I've hurt you. When you brought up the past, I realized that there is still pain there, and I understand why. I know I can't change what happened before, but I wish I had handled things differently.\n\nThe truth is that you mean a lot to me. I care about you deeply, and I don't want to lose you. Sometimes I act foolishly, and sometimes I don't handle things the way I should. For that, I am truly sorry.\n\nI'm not writing this to prove that I'm right or that you're wrong. I'm writing this because I want you to know how important you are to me. I never wanted to make you feel alone, unimportant, or unheard.\n\nI know that trust and healing take time. I don't expect everything to be fixed by one message. I just want to be honest with you and let you know that I care, that I'm listening, and that I'm willing to do better.\n\nNo matter how difficult things feel right now, my feelings for you are real, and I appreciate every moment we've shared.\n\nI know things are not perfect between us. We both get hurt, we both make mistakes, and sometimes we don't understand each other the way we should. But even after all of that, you are still the person I think about, the person I care about, and the person I want in my life.\n\nThank you for reading.\n\n— Faiz ❤️`;


/* ===========================
   PAGE NAVIGATION
   =========================== */
let currentPage = 1;
let transitioning = false;

function goToPage(n) {
  if (transitioning) return;
  const from = document.getElementById(`page-${currentPage}`);
  const to   = document.getElementById(`page-${n}`);
  if (!from || !to) return;

  transitioning = true;

  // Exit current
  from.classList.remove('active');
  from.classList.add('exit');

  setTimeout(() => {
    from.classList.remove('exit');
    currentPage = n;

    // Enter new
    to.classList.add('active');

    // Trigger typewriters
    if (n === 3) {
      setTimeout(() => {
        const el = document.getElementById('typewriter-3');
        const btn = document.getElementById('btn-3');
        if (el) {
          typewrite(el, TYPEWRITER_3, 28, () => {
            if (btn) {
              btn.classList.remove('hidden');
              btn.classList.add('visible');
            }
          });
        }
      }, 400);
    }

    if (n === 5) {
      setTimeout(() => {
        const el = document.getElementById('typewriter-5');
        const btn = document.getElementById('btn-5');
        if (el) {
          typewrite(el, TYPEWRITER_5, 18, () => {
            if (btn) {
              btn.classList.remove('hidden');
              btn.classList.add('visible');
            }
          });
        }
      }, 400);
    }

    transitioning = false;
  }, 700);
}


/* ===========================
   HEART FINALE
   =========================== */
function showFinale() {
  const overlay = document.getElementById('finale-overlay');
  const burst   = document.getElementById('heart-burst');

  overlay.classList.remove('hidden');
  // Force reflow so transition works
  void overlay.offsetHeight;
  overlay.classList.add('visible');

  // Center heart
  const center = document.createElement('div');
  center.className = 'heart-center';
  center.textContent = '❤️';
  burst.appendChild(center);

  // Burst particles
  const angles = [0, 45, 90, 135, 180, 225, 270, 315];
  const distances = [70, 90, 80, 85, 70, 90, 80, 75];

  angles.forEach((angle, i) => {
    const p = document.createElement('div');
    p.className = 'heart-particle';
    p.textContent = '❤️';
    const rad = (angle * Math.PI) / 180;
    const d   = distances[i];
    const dx  = Math.cos(rad) * d;
    const dy  = Math.sin(rad) * d;
    p.style.setProperty('--dx', dx + 'px');
    p.style.setProperty('--dy', dy + 'px');
    p.style.setProperty('--rot', (Math.random() * 60 - 30) + 'deg');
    p.style.animationDelay = (i * 60) + 'ms';
    burst.appendChild(p);
  });
}


/* ===========================
   EVENT DELEGATION
   =========================== */
document.addEventListener('click', function (e) {
  // Continue buttons
  const btn = e.target.closest('[data-next]');
  if (btn) {
    const next = parseInt(btn.getAttribute('data-next'), 10);
    if (!isNaN(next)) {
      goToPage(next);
      return;
    }
  }

  // Final button
  if (e.target.closest('#final-btn')) {
    showFinale();
    return;
  }
});


/* ===========================
   INIT: show page 1
   =========================== */
document.addEventListener('DOMContentLoaded', () => {
  const first = document.getElementById('page-1');
  if (first) first.classList.add('active');
});