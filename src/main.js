import '@fontsource/bodoni-moda/latin-400.css';
import '@fontsource/bodoni-moda/latin-400-italic.css';
import '@fontsource/manrope/latin-400.css';
import '@fontsource/manrope/latin-600.css';
import '@fontsource/manrope/latin-700.css';
import './styles.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const header = document.querySelector('#site-header');
const chapters = [...document.querySelectorAll('[data-chapter]')];
const chapterLinks = [...document.querySelectorAll('.chapter-nav a')];
const counter = document.querySelector('#current-chapter');
let chapterOffsets = [];
let currentChapter = -1;

function measureChapters() {
  chapterOffsets = chapters.map((chapter) => chapter.getBoundingClientRect().top + window.scrollY);
}

function updateHeader() {
  header.classList.toggle('is-scrolled', window.scrollY > 48);
  const readingPosition = window.scrollY + window.innerHeight * 0.42;
  let next = 0;
  chapterOffsets.forEach((offset, index) => {
    if (offset <= readingPosition) next = index;
  });
  if (next === currentChapter) return;
  currentChapter = next;
  counter.textContent = chapters[next].dataset.chapter;
  chapterLinks.forEach((link, index) => {
    if (index === next) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

measureChapters();
updateHeader();
ScrollTrigger.create({
  start: 0,
  end: 'max',
  onUpdate: updateHeader,
  onRefresh: () => {
    measureChapters();
    updateHeader();
  },
});

const motion = gsap.matchMedia();
motion.add({
  reduced: '(prefers-reduced-motion: reduce)',
  desktop: '(min-width: 760px)',
  mobile: '(max-width: 759px)',
}, ({ conditions }) => {
  if (conditions.reduced) return;
  const distance = conditions.desktop ? 5 : 2;
  document.querySelectorAll('[data-parallax]').forEach((image) => {
    const frame = image.closest('.photo-frame, .hero');
    const isHero = frame.classList.contains('hero');
    gsap.fromTo(image, { yPercent: -distance }, {
      yPercent: distance,
      ease: 'none',
      scrollTrigger: {
        trigger: frame,
        start: isHero ? 'top top' : 'top bottom',
        end: 'bottom top',
        scrub: 0.55,
      },
    });
  });
});

const envelope = document.querySelector('#envelope-button');
const envelopeLabel = document.querySelector('#envelope-label');
const giftDetails = document.querySelector('#gift-details');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

envelope.addEventListener('click', () => {
  const open = envelope.getAttribute('aria-expanded') !== 'true';
  envelope.setAttribute('aria-expanded', String(open));
  envelope.classList.toggle('is-open', open);
  envelopeLabel.textContent = open ? 'Cerrar el sobre' : 'Abrir el sobre';
  giftDetails.hidden = !open;
  if (open) {
    giftDetails.animate(
      [{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'translateY(0)' }],
      { duration: reducedMotion.matches ? 0 : 450, easing: 'ease-out' },
    );
  }
  ScrollTrigger.refresh();
  if (open) {
    requestAnimationFrame(() => giftDetails.scrollIntoView({
      block: 'start',
      behavior: reducedMotion.matches ? 'instant' : 'smooth',
    }));
  }
});

// Image dimensions and local fonts can settle after the initial layout.
window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
document.fonts.ready.then(() => ScrollTrigger.refresh());
