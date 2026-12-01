import { stays } from './config/stays';
import { localizePath, ui, type Lang } from './i18n';

// En-tête : les deux pages utiles hors de l'accueil, dans la langue de la page.
export const getHeaderData = (lang: Lang) => ({
  links: [
    { text: ui[lang].support, href: localizePath('/support/', lang) },
    { text: ui[lang].privacy, href: localizePath('/privacy/', lang) },
  ],
});

// Pied de page : une ligne, sans nom de personne.
export const getFooterData = (lang: Lang) => ({
  links: [
    { text: ui[lang].support, href: localizePath('/support/', lang) },
    { text: ui[lang].privacy, href: localizePath('/privacy/', lang) },
    { text: ui[lang].press, href: localizePath('/press/', lang) },
    { text: stays.supportEmail, href: `mailto:${stays.supportEmail}` },
  ],
  footNote: `© ${new Date().getFullYear()} Stays`,
});
