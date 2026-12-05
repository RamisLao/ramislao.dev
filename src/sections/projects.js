import { projects, gameProjects, beyondProjects } from '../data/projects.js';
import { onLangChange } from '../i18n/index.js';
import { openSheet } from '../components/sheet.js';
import { projectCard } from '../components/projectCard.js';
import { projectSheet } from '../sheets/projectSheet.js';

/**
 * Projects, in two parts: "Games & Interactive" first, then "Beyond Games".
 * Each part lists its projects in the order set in data/projects.js.
 * On phones each part is a swipeable strip.
 */
export function initProjects(root) {
  const parts = [
    [root.querySelector('[data-grid="games"]'), gameProjects],
    [root.querySelector('[data-grid="beyond"]'), beyondProjects],
  ];

  const render = () => parts.forEach(([el, list]) => (el.innerHTML = list.map((p) => projectCard(p)).join('')));

  // Clicking anywhere on a card opens its side sheet
  root.addEventListener('click', (e) => {
    const cardEl = e.target.closest('.project-card');
    if (!cardEl) return;
    const id = cardEl.querySelector('[data-project]').dataset.project;
    const project = projects.find((p) => p.id === id);
    if (project) openSheet(projectSheet(project));
  });

  parts.forEach(([el]) => initPreviews(el));
  render();
  onLangChange(render);
}

/** Cards with a looping video play it on hover / keyboard focus (desktop only). */
function initPreviews(container) {
  const canHover = matchMedia('(hover: hover) and (pointer: fine)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');

  const start = (card) => {
    if (!canHover.matches || reduced.matches || !card?.dataset.preview) return;
    let video = card.querySelector('.card-preview');
    if (!video) {
      video = document.createElement('video');
      video.className = 'card-preview';
      Object.assign(video, { muted: true, loop: true, playsInline: true, preload: 'auto', src: card.dataset.preview });
      video.setAttribute('aria-hidden', 'true');
      card.querySelector('.card-media').append(video);
    }
    // Fade in once a frame is actually on screen, not as soon as playback is requested
    const show = () => !video.paused && card.classList.add('previewing');
    video
      .play()
      .then(() => (video.requestVideoFrameCallback ? video.requestVideoFrameCallback(show) : show()))
      .catch(() => {});
  };
  const stop = (card) => {
    const video = card?.querySelector('.card-preview');
    card?.classList.remove('previewing');
    video?.pause();
  };

  container.addEventListener('pointerover', (e) => {
    const card = e.target.closest('.project-card');
    if (card && !card.contains(e.relatedTarget)) start(card);
  });
  container.addEventListener('pointerout', (e) => {
    const card = e.target.closest('.project-card');
    if (card && !card.contains(e.relatedTarget)) stop(card);
  });
  container.addEventListener('focusin', (e) => start(e.target.closest('.project-card')));
  container.addEventListener('focusout', (e) => stop(e.target.closest('.project-card')));
}
