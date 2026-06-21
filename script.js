/* ═══════════════════════
   ★ CHANGE THESE
═══════════════════════ */
const SONG_FILE  = 'BEAUTIFUL BOY (DARLING BOY). (Ultimate Mix, 2020) - John Lennon (official music video HD).mp3';
const SONG_TITLE = 'Beautiful Boy';
const AUTOPLAY   = true;

/* ═══════════════════════
   FLOATING AUDIO BUTTON
═══════════════════════ */
const aud       = document.getElementById('aud');
const floatBtn  = document.getElementById('floatBtn');

aud.src = SONG_FILE;

function togglePlay(){
  if(aud.paused){
    aud.play();
    floatBtn.classList.add('playing');
  } else {
    aud.pause();
    floatBtn.classList.remove('playing');
  }
}

aud.addEventListener('loadedmetadata', () => {
  if(AUTOPLAY) aud.play().then(() => floatBtn.classList.add('playing')).catch(() => {});
});

aud.addEventListener('ended', () => {
  floatBtn.classList.remove('playing');
});

/* ═══════════════════════
   SCROLL PROGRESS BAR
═══════════════════════ */
const progressBar = document.getElementById('progress-bar');
window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docH = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = (scrollTop / docH * 100) + '%';
}, { passive: true });

/* ═══════════════════════
   FILM GRAIN CANVAS
═══════════════════════ */
(function(){
  const c   = document.getElementById('grain');
  const ctx = c.getContext('2d');
  let W, H, frameId;

  function resize(){ W = c.width = window.innerWidth; H = c.height = window.innerHeight; }
  window.addEventListener('resize', resize);
  resize();

  let lastT = 0;
  function tick(t){
    if(t - lastT > 66){
      lastT = t;
      const img = ctx.createImageData(W, H);
      const d   = img.data;
      for(let i = 0; i < d.length; i += 4){
        const v = Math.random() * 255 | 0;
        d[i] = d[i+1] = d[i+2] = v;
        d[i+3] = 14;
      }
      ctx.putImageData(img, 0, 0);
    }
    frameId = requestAnimationFrame(tick);
  }
  frameId = requestAnimationFrame(tick);

  document.addEventListener('visibilitychange', () => {
    if(document.hidden){ cancelAnimationFrame(frameId); }
    else { frameId = requestAnimationFrame(tick); }
  });
})();

/* ═══════════════════════
   LUXURY CURSOR DOT
═══════════════════════ */
const cursorDot = document.getElementById('cursor-dot');
let cursorActive = false;
document.addEventListener('mousemove', e => {
  if(!cursorActive){ cursorDot.style.opacity = '.55'; cursorActive = true; }
  cursorDot.style.left = e.clientX + 'px';
  cursorDot.style.top  = e.clientY + 'px';
}, { passive: true });
document.addEventListener('mouseleave', () => { cursorDot.style.opacity = '0'; cursorActive = false; });

/* ═══════════════════════
   PARALLAX — frame breathe
═══════════════════════ */
const frame = document.querySelector('.frame');
let ticking = false;
window.addEventListener('scroll', () => {
  if(!ticking){
    requestAnimationFrame(() => {
      frame.style.transform = `translateY(${window.scrollY * 0.012}px)`;
      ticking = false;
    });
    ticking = true;
  }
}, { passive: true });

/* ═══════════════════════
   SCROLL REVEAL
═══════════════════════ */
const reveals = document.querySelectorAll('.reveal');

const obs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(!entry.isIntersecting) return;
    const block = entry.target.closest('.mem,.closing');
    if(block){
      block.querySelectorAll('.reveal').forEach((el, i) =>
        setTimeout(() => el.classList.add('visible'), i * 180));
    } else {
      entry.target.classList.add('visible');
    }
    obs.unobserve(entry.target);
  });
}, { threshold: 0.08, rootMargin: '0px 0px -50px 0px' });

reveals.forEach(el => obs.observe(el));

window.addEventListener('load', () => {
  setTimeout(() => {
    document.querySelectorAll('.reveal:not(.visible)').forEach(el => {
      el.classList.add('visible');
    });
  }, 1200);
});

/* ═══════════════════════
   MEM COPY STAGGER
═══════════════════════ */
document.querySelectorAll('.mem-copy').forEach(copy => {
  Array.from(copy.children).forEach((child, i) => {
    child.style.transitionDelay = `${i * 90 + 120}ms`;
  });
});

/* ═══════════════════════
   FRAME CORNER SHIMMER
═══════════════════════ */
let scrollTimer;
const corners = document.querySelectorAll('.frame-corner');
window.addEventListener('scroll', () => {
  clearTimeout(scrollTimer);
  scrollTimer = setTimeout(() => {
    corners.forEach(c => {
      c.style.opacity = '.75';
      setTimeout(() => c.style.opacity = '', 600);
    });
  }, 300);
}, { passive: true });

/* ═══════════════════════
   BEST DAD CARD REVEAL
═══════════════════════ */
(function(){
  const btn         = document.getElementById('revealBtn');
  const overlay     = document.getElementById('bestdadOverlay');
  const closeBtn    = document.getElementById('bestdadClose');
  const particleHost= document.getElementById('bestdadParticles');
  if(!btn || !overlay) return;

  const symbols = ['✦','✧','♥','✦','✧'];

  function burstParticles(){
    particleHost.innerHTML = '';
    const count = 26;
    for(let i = 0; i < count; i++){
      const p        = document.createElement('span');
      p.className    = 'bestdad-particle';
      p.textContent  = symbols[Math.floor(Math.random() * symbols.length)];
      const startX   = Math.random() * 100;
      const drift    = (Math.random() * 2 - 1) * 120;
      const duration = 3.2 + Math.random() * 2.2;
      const delay    = Math.random() * .6;
      const size     = 10 + Math.random() * 12;
      const rotate   = (Math.random() * 2 - 1) * 180;
      p.style.left   = startX + '%';
      p.style.fontSize = size + 'px';
      p.style.setProperty('--drift', drift + 'px');
      p.style.setProperty('--rot', rotate + 'deg');
      p.style.animation = `particleFall ${duration}s ease-in ${delay}s forwards`;
      particleHost.appendChild(p);
    }
  }

  function openCard(){
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    burstParticles();
  }
  function closeCard(){
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  btn.addEventListener('click', openCard);
  closeBtn.addEventListener('click', closeCard);
  overlay.addEventListener('click', e => { if(e.target === overlay) closeCard(); });
  document.addEventListener('keydown', e => {
    if(e.key === 'Escape' && overlay.classList.contains('open')) closeCard();
  });
})();