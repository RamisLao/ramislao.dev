import { projects, gameProjects, beyondProjects } from '../data/projects.js';
import { onLangChange, t } from '../i18n/index.js';
import { openSheet } from '../components/sheet.js';
import { projectCard } from '../components/projectCard.js';
import { projectSheet } from '../sheets/projectSheet.js';

/**
 * Projects, in two parts: "Games & Tools" first, then "Beyond Games".
 * Each part lists its projects in the order set in data/projects.js.
 * On phones each part is a swipeable strip.
 */
export function initProjects(root) {
  const parts = [
    [root.querySelector('[data-grid="games"]'), gameProjects],
    [root.querySelector('[data-grid="beyond"]'), beyondProjects],
  ];

  // How many projects each part has, in a small line above its grid
  const counts = [
    [root.querySelector('[data-count="games"]'), gameProjects.length],
    [root.querySelector('[data-count="beyond"]'), beyondProjects.length],
  ];

  const render = () => {
    parts.forEach(([el, list]) => (el.innerHTML = list.map((p) => projectCard(p)).join('')));
    counts.forEach(([el, n]) => {
      if (el) el.textContent = n === 1 ? t('projects.countOne') : t('projects.count', { n });
    });
  };

  // Clicking anywhere on a card opens its side sheet
  root.addEventListener('click', (e) => {
    const cardEl = e.target.closest('.project-card');
    if (!cardEl) return;
    openProject(cardEl.querySelector('[data-project]').dataset.project);
  });

  // A button in another sheet, or a link in About, can open a project's sheet
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-open-project]');
    if (!btn || e.ctrlKey || e.metaKey || e.shiftKey) return; // Ctrl+click on a link still opens a new tab
    e.preventDefault();
    openProject(btn.dataset.openProject);
  });

  parts.forEach(([el]) => initPreviews(el));
  render();
  onLangChange(render);

  // A link like ?project=noys-save opens that project's sheet on load
  const linked = new URLSearchParams(location.search).get('project');
  if (linked && projects.some((p) => p.id === linked)) {
    root.querySelector(`[data-project="${CSS.escape(linked)}"]`)?.closest('.project-card')?.scrollIntoView({ block: 'center' });
    openProject(linked);
  }
}

/** Opens a project's sheet and keeps its link (?project=id) in the address bar while it's open. */
function openProject(id) {
  const project = projects.find((p) => p.id === id);
  if (!project) return;
  setProjectParam(id);
  openSheet({ ...projectSheet(project), onClose: () => setProjectParam(null) });
}

function setProjectParam(id) {
  const url = new URL(location.href);
  if (id) url.searchParams.set('project', id);
  else url.searchParams.delete('project');
  history.replaceState(history.state, '', url);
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
  // Only keyboard focus plays the clip: closing a sheet hands focus back to its card,
  // and that alone shouldn't start a video under a pointer that isn't there.
  container.addEventListener('focusin', (e) => {
    if (e.target.matches(':focus-visible')) start(e.target.closest('.project-card'));
  });
  container.addEventListener('focusout', (e) => stop(e.target.closest('.project-card')));
}
