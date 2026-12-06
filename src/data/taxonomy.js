/**
 * Project types and roles, used by the project filters and labels.
 * To add a new one, add a key here and use that key in projects.js.
 *
 * Each project type has its own color (a token from tokens.css), used by the dot
 * next to the type on cards and sheets, so the same label always has the same color.
 */

export const projectTypes = {
  videogame:   { en: 'Videogame', es: 'Videojuego', color: 'var(--accent)' },
  tool:        { en: 'Tool', es: 'Herramienta', color: 'var(--primary-deep)' }, // e.g. a Unity package
  webapp:      { en: 'Web app', es: 'App web', color: 'var(--secondary)' },
  mobile:      { en: 'Mobile app', es: 'App móvil', color: 'var(--primary)' },
  branding:    { en: 'Branding', es: 'Branding', color: 'var(--pop)' },
  other:       { en: 'Other', es: 'Otro', color: 'var(--highlight)' },
};

/** The dot shown before a project's type, in that type's color. */
export const typeDot = (type) => `<span class="dot" style="background:${projectTypes[type]?.color || 'var(--ink-soft)'}"></span>`;

export const roles = {
  // Labels name the activity in both languages ("Production", not "Producer").
  // This order is the order they're shown in on every card and sheet, whatever the
  // order in a project's file: closest to "Game Programmer & Technical Designer" first.
  programmer:      { en: 'Programming', es: 'Programación' },
  gameDesigner:    { en: 'Game Design', es: 'Diseño de juegos' },
  uxDesigner:      { en: 'UI/UX Design', es: 'Diseño UI/UX' },
  producer:        { en: 'Production', es: 'Producción' },
  artDirector:     { en: 'Art Direction', es: 'Dirección de arte' },
  graphicDesigner: { en: 'Graphic Design', es: 'Diseño gráfico' },
  community:       { en: 'Community Management', es: 'Gestión de comunidad' },
  music:           { en: 'Music', es: 'Música' },
};

/** A project's roles as labels, in the order above. */
const ROLE_ORDER = Object.keys(roles);
export const roleLabels = (list = []) =>
  [...list].sort((a, b) => ROLE_ORDER.indexOf(a) - ROLE_ORDER.indexOf(b)).map((r) => roles[r]);
