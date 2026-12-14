// The 404 page (404.html): same fonts and colors as the site, in the visitor's language
import '@fontsource-variable/dm-sans/opsz.css';
import '@fontsource-variable/outfit/wght.css';
import './styles/tokens.css';
import './styles/base.css';
import './styles/not-found.css';
import { getLang } from './i18n/index.js';

const TEXT = {
  en: {
    title: 'This page doesn’t exist',
    text: 'The link may be broken, or the page may have moved.',
    home: 'Go to the portfolio',
    tab: 'Page not found — Ramis Lao',
  },
  es: {
    title: 'Esta página no existe',
    text: 'Puede que el enlace esté roto o que la página se haya movido.',
    home: 'Ir al portafolio',
    tab: 'Página no encontrada — Ramis Lao',
  },
};

const lang = getLang();
const text = TEXT[lang] || TEXT.en;
document.documentElement.lang = lang;
document.title = text.tab;
document.querySelectorAll('[data-nf]').forEach((el) => (el.textContent = text[el.dataset.nf]));
// The home link follows the site's folder (also works when the site lives in a subfolder)
document.querySelector('.nf-home').href = import.meta.env.BASE_URL;
