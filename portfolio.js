const navbar   = document.getElementById('navbar');
const hamburger= document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  hamburger.querySelector('i').className =
    navLinks.classList.contains('open') ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
});

navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.querySelector('i').className = 'fa-solid fa-bars';
  });
});

// ===== SCROLL REVEAL =====
const reveals = document.querySelectorAll('.reveal');
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(e => { if(e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.12 });
reveals.forEach(el => revealObs.observe(el));

// ===== SKILL BARS =====
const barObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if(e.isIntersecting) {
      e.target.querySelectorAll('.skill-fill').forEach(fill => {
        fill.style.width = fill.dataset.width + '%';
      });
      barObs.unobserve(e.target);
    }
  });
}, { threshold: 0.3 });

const barsSection = document.querySelector('.skills-bars');
if(barsSection) barObs.observe(barsSection);

// ===== TESTIMONIALS SLIDER =====
(function(){
  const track  = document.getElementById('testiTrack');
  const dotsWrap = document.getElementById('testiDots');
  const prev   = document.getElementById('testiPrev');
  const next   = document.getElementById('testiNext');
  if(!track) return;

  const cards  = Array.from(track.children);
  const total  = cards.length;
  let current  = 0;

  function perView() { return window.innerWidth < 768 ? 1 : 2; }

  function maxIdx() { return total - perView(); }

  function buildDots() {
    dotsWrap.innerHTML = '';
    for(let i = 0; i <= maxIdx(); i++) {
      const d = document.createElement('button');
      d.className = 'testi-dot' + (i === current ? ' active' : '');
      d.addEventListener('click', () => goTo(i));
      dotsWrap.appendChild(d);
    }
  }

  function goTo(i) {
    current = Math.max(0, Math.min(i, maxIdx()));
    const w   = cards[0].getBoundingClientRect().width;
    const gap = 28;
    track.style.transform = `translateX(-${current * (w + gap)}px)`;
    dotsWrap.querySelectorAll('.testi-dot').forEach((d,idx) =>
      d.classList.toggle('active', idx === current));
    prev.disabled = current === 0;
    next.disabled = current >= maxIdx();
  }

  prev.addEventListener('click', () => goTo(current - 1));
  next.addEventListener('click', () => goTo(current + 1));
  window.addEventListener('resize', () => { buildDots(); goTo(Math.min(current, maxIdx())); });

  buildDots();
  goTo(0);
})();
