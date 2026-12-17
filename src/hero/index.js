import { t, onLangChange } from '../i18n/index.js';
import { esc } from '../utils/dom.js';

// Text colors that stay readable on the light pill (all ≥ 4.5:1)
// Three clearly different hues: blue, green, crimson
const ROLE_COLORS = ['var(--secondary)', 'var(--tertiary, #23703a)', 'var(--primary)'];

/**
 * Keeps the hero the same height while scrolling on touch screens: some phone browsers
 * (and browsers inside apps) resize the page when their bars hide, which would stretch the
 * hero and shake the shapes. It's measured again only when the width changes (turning the phone).
 */
function lockHeight(hero) {
  if (!window.matchMedia('(hover: none), (pointer: coarse)').matches) return;
  let width = 0;
  const measure = () => {
    if (window.innerWidth === width) return;
    width = window.innerWidth;
    hero.style.removeProperty('--svh');
    const probe = document.createElement('div');
    probe.style.cssText = 'position:absolute;visibility:hidden;height:calc(100 * var(--svh))';
    hero.append(probe);
    hero.style.setProperty('--svh', `${probe.getBoundingClientRect().height / 100}px`);
    probe.remove();
  };
  measure();
  window.addEventListener('resize', measure);
}

/** The playground buttons go in when pressed, and stay in long enough for a quick tap to show it. */
function initPress(hero) {
  const MIN_MS = 130;
  hero.querySelectorAll('.hero-tool').forEach((button) => {
    let since = 0;
    let timer;
    const release = () => {
      clearTimeout(timer);
      timer = setTimeout(() => button.classList.remove('is-pressed'), Math.max(0, since + MIN_MS - performance.now()));
    };
    button.addEventListener('pointerdown', () => {
      clearTimeout(timer);
      since = performance.now();
      button.classList.add('is-pressed');
    });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach((type) => button.addEventListener(type, release));
  });
}

export function initHero() {
  const hero = document.getElementById('home');
  lockHeight(hero);
  initPress(hero);

  // "Production · Programming · Design" — each word in its own color
  const roles = document.querySelector('[data-hero-roles]');
  const renderRoles = () => {
    roles.innerHTML = t('hero.roles')
      .map((word, i) => `<span style="color:${ROLE_COLORS[i % ROLE_COLORS.length]}">${esc(word)}</span>`)
      .join('<span class="hero-sep" aria-hidden="true">·</span>');
  };
  renderRoles();
  onLangChange(renderRoles);

  // The playground (three.js + Matter.js, the heaviest download on the site) starts only
  // once the page has finished loading and the browser is idle, so text, images and
  // scrolling come first. Visitors who turned on "data saver" don't get it at all.
  if (navigator.connection?.saveData) return;
  const canvas = document.querySelector('[data-hero-canvas]');
  const start = () =>
    import('./heroScene.js')
      .then(({ createHeroScene }) => createHeroScene(canvas))
      .catch((err) => console.warn('3D hero unavailable:', err));
  const whenIdle = () => (window.requestIdleCallback ? requestIdleCallback(start, { timeout: 1500 }) : setTimeout(start, 200));
  if (document.readyState === 'complete') whenIdle();
  else window.addEventListener('load', whenIdle, { once: true });
}
