/**
 * Project types and roles, used by the project filters and labels.
 * To add a new one, add a key here and use that key in projects.js.
 *
 * Each project type has its own color (a token from tokens.css), used by the dot
 * next to the type on cards and sheets, so the same label always has the same color.
 */

export const projectTypes = {
  videogame:   { en: 'Videogame', es: 'Videojuego', color: 'var(--accent)' },
  webapp:      { en: 'Web app', es: 'App web', color: 'var(--secondary)' },
  mobile:      { en: 'Mobile app', es: 'App móvil', color: 'var(--primary)' },
  branding:    { en: 'Branding', es: 'Branding', color: 'var(--pop)' },
  other:       { en: 'Other', es: 'Otro', color: 'var(--highlight)' },
};

/** The dot shown before a project's type, in that type's color. */
export const typeDot = (type) => `<span class="dot" style="background:${projectTypes[type]?.color || 'var(--ink-soft)'}"></span>`;

export const roles = {
  // Labels name the activity in both languages ("Production", not "Producer").
  // Production, programming and the three kinds of design first (the hero's "Design" covers all three)
  producer:        { en: 'Production', es: 'Producción' },
  programmer:      { en: 'Programming', es: 'Programación' },
  gameDesigner:    { en: 'Game Design', es: 'Diseño de juegos' },
  uxDesigner:      { en: 'UI/UX Design', es: 'Diseño UI/UX' },
  graphicDesigner: { en: 'Graphic Design', es: 'Diseño gráfico' },
  artDirector:     { en: 'Art Direction', es: 'Dirección de arte' },
  music:           { en: 'Music', es: 'Música' },
  community:       { en: 'Community Management', es: 'Gestión de comunidad' },
};
