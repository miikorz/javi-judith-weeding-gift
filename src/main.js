import '@fontsource-variable/fraunces/full.css';
import '@fontsource-variable/fraunces/full-italic.css';
import '@fontsource-variable/instrument-sans';
import './styles.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const root = document.documentElement;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

// Every progressive enhancement keys off this class. Without JavaScript the
// page stays fully readable and the gift letter is visible from the start.
root.classList.add('js');

const header = document.querySelector('.site-header');
const progressBar = document.querySelector('#scroll-progress-bar');
const navLinks = [...document.querySelectorAll('.chapter-nav a')];
const sections = [...document.querySelectorAll('main section[data-chapter]')];

let sectionTops = [];
let activeId = '';

function measureSections() {
  sectionTops = sections.map((section) => ({
    id: section.id,
    top: section.getBoundingClientRect().top + window.scrollY,
  }));
}

function updateScrollUI() {
  const scrollY = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  if (progressBar) {
    const progress = maxScroll > 0 ? Math.min(1, Math.max(0, scrollY / maxScroll)) : 0;
    progressBar.style.transform = `scaleX(${progress})`;
  }
  header?.classList.toggle('is-scrolled', scrollY > 16);

  const probe = scrollY + window.innerHeight * 0.38;
  let current = sectionTops[0]?.id ?? '';
  for (const section of sectionTops) {
    if (probe >= section.top) current = section.id;
  }
  if (current && current !== activeId) {
    activeId = current;
    navLinks.forEach((link) => {
      if (link.getAttribute('href') === `#${current}`) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
}

let scrollTicking = false;
function onScroll() {
  if (scrollTicking) return;
  scrollTicking = true;
  requestAnimationFrame(() => {
    updateScrollUI();
    scrollTicking = false;
  });
}

function refreshLayout() {
  measureSections();
  updateScrollUI();
}

window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('resize', refreshLayout, { passive: true });
window.addEventListener('load', refreshLayout);
ScrollTrigger.addEventListener('refresh', measureSections);
if (document.fonts?.ready) document.fonts.ready.then(refreshLayout);

measureSections();
updateScrollUI();

/* --------------------------------------------------------------------------
   Motion: hero entrance, scroll-linked drift, parallax photos and reveals.
   Everything inside this media query is skipped for reduced motion.
   -------------------------------------------------------------------------- */
const motion = gsap.matchMedia();

motion.add('(prefers-reduced-motion: no-preference)', () => {
  // Hero entrance. Elements are visible by default, so a failed script never hides them.
  const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
  intro
    .from('.hero-kicker', { y: 18, opacity: 0, duration: 0.7 }, 0.08)
    .from('.hero-title .line-inner', { yPercent: 112, duration: 1.05, stagger: 0.1 }, 0.16)
    .from('.hero-se-casan', { y: 26, opacity: 0, rotate: 2, duration: 0.8 }, 0.52)
    .from('.hero-deck > *', { y: 22, opacity: 0, duration: 0.8, stagger: 0.12 }, 0.62)
    .from('.hero-sun', { opacity: 0, duration: 1.1, ease: 'power2.out' }, 0.2)
    .from('.hero-photo', { y: 44, opacity: 0, duration: 1.05 }, 0.32)
    .from('.sticker-inner', { scale: 0.3, rotate: -50, opacity: 0, duration: 0.8, ease: 'back.out(1.7)' }, 0.82)
    .from('.hero-bottom > *', { y: 12, opacity: 0, duration: 0.6, stagger: 0.08 }, 0.9);

  // Images move inside their cropped frames so page layout and text never shift.
  gsap.utils.toArray('[data-parallax-img]').forEach((img) => {
    const frame = img.closest('.cut-frame');
    if (!frame) return;
    gsap.fromTo(
      img,
      { yPercent: -4.2 },
      {
        yPercent: 4.2,
        ease: 'none',
        scrollTrigger: {
          trigger: frame,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.6,
        },
      },
    );
  });

  // Decorative layers drift against the scroll direction.
  gsap.utils.toArray('[data-drift]').forEach((el) => {
    const amount = Number.parseFloat(el.dataset.drift) || 10;
    const scope = el.closest('section') ?? el.closest('footer');
    if (!scope) return;
    gsap.fromTo(
      el,
      { yPercent: -amount },
      {
        yPercent: amount,
        ease: 'none',
        scrollTrigger: { trigger: scope, start: 'top bottom', end: 'bottom top', scrub: 0.8 },
      },
    );
  });

  gsap.utils.toArray('[data-drift-x]').forEach((el) => {
    const amount = Number.parseFloat(el.dataset.driftX) || 6;
    const scope = el.closest('section') ?? el.closest('footer');
    if (!scope) return;
    gsap.fromTo(
      el,
      { xPercent: -amount },
      {
        xPercent: amount,
        ease: 'none',
        scrollTrigger: { trigger: scope, start: 'top bottom', end: 'bottom top', scrub: 0.8 },
      },
    );
  });

  gsap.utils.toArray('[data-turn]').forEach((el) => {
    const amount = Number.parseFloat(el.dataset.turn) || 30;
    const scope = el.closest('section');
    if (!scope) return;
    gsap.fromTo(
      el,
      { rotate: 0 },
      {
        rotate: amount,
        ease: 'none',
        scrollTrigger: { trigger: scope, start: 'top bottom', end: 'bottom top', scrub: 0.8 },
      },
    );
  });

  // One-shot reveals for headings and photo collages.
  gsap.utils.toArray('[data-reveal]').forEach((el) => {
    gsap.from(el, {
      y: 34,
      opacity: 0,
      duration: 0.85,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: { trigger: el, start: 'top 89%', once: true },
    });
  });
});

/* --------------------------------------------------------------------------
   Gift envelope. Without JavaScript the letter is already visible; with
   JavaScript the envelope becomes the gate and opens by click, tap or keyboard.
   -------------------------------------------------------------------------- */
const envelopeStage = document.querySelector('#envelope-stage');
const envelopeButton = document.querySelector('#envelope-button');
const giftLetter = document.querySelector('#gift-letter');

if (envelopeStage && envelopeButton && giftLetter) {
  envelopeStage.hidden = false;
  giftLetter.hidden = true;

  let opened = false;

  const finishReveal = () => {
    envelopeStage.hidden = true;
    giftLetter.hidden = false;
    giftLetter.classList.add('is-open');
    const heading = giftLetter.querySelector('#gift-reveal-title');
    heading?.focus({ preventScroll: true });
    ScrollTrigger.refresh();
    refreshLayout();
  };

  const openEnvelope = () => {
    if (opened) return;
    opened = true;
    envelopeButton.disabled = true;
    envelopeButton.setAttribute('aria-expanded', 'true');

    if (reduceMotion.matches) {
      finishReveal();
      return;
    }

    const scene = envelopeButton.querySelector('.envelope-scene');
    const flap = envelopeButton.querySelector('.env-flap');
    const seal = envelopeButton.querySelector('.env-seal');
    const peek = envelopeButton.querySelector('.env-letter-peek');

    const timeline = gsap.timeline({
      onComplete: () => {
        finishReveal();
        gsap.from(giftLetter, {
          y: 44,
          opacity: 0,
          scale: 0.975,
          duration: 0.75,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
        gsap.from(giftLetter.querySelectorAll('.letter-ticket > *, .letter-signoff, .signatures li, .letter-ps'), {
          y: 16,
          opacity: 0,
          duration: 0.5,
          stagger: 0.025,
          ease: 'power2.out',
          delay: 0.1,
          clearProps: 'transform,opacity',
        });
      },
    });

    timeline
      .set(flap, { zIndex: 1 })
      .to(seal, { scale: 0.35, rotate: -32, opacity: 0, duration: 0.28, ease: 'power2.in' })
      .to(flap, { rotateX: 180, duration: 0.62, ease: 'power2.inOut' }, '-=0.06')
      .to(peek, { yPercent: -34, duration: 0.4, ease: 'power2.out' }, '-=0.24')
      .to(scene, { y: -10, scale: 1.02, duration: 0.32, ease: 'power1.inOut' }, '-=0.12')
      .to(envelopeStage, { opacity: 0, y: 24, duration: 0.28, ease: 'power1.in' }, '+=0.06');
  };

  envelopeButton.addEventListener('click', openEnvelope);
}
