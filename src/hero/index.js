import { t, onLangChange } from '../i18n/index.js';
import { esc } from '../utils/dom.js';

// Text colors that stay readable on the light pill (all ≥ 4.5:1)
// Three clearly different hues: blue, green, crimson
const ROLE_COLORS = ['var(--secondary)', 'var(--tertiary, #23703a)', 'var(--primary)'];

export function initHero() {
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
