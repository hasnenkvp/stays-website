// Langues du site : français à la racine (/), anglais sous /en/.
// Les pages existant dans les deux langues sont listées dans `bilingualPaths` : elles reçoivent
// les balises hreflang et le sélecteur FR / EN pointe vers leur équivalent exact.

export const languages = ['fr', 'en'] as const;
export type Lang = (typeof languages)[number];
export const defaultLang: Lang = 'fr';

/** Pages traduites, chemin sans préfixe de langue. */
const bilingualPaths = ['/', '/press/', '/privacy/', '/support/'];

/** Langue d'une page, d'après `Astro.currentLocale` (i18n d'Astro) ou le chemin. La 404, unique pour tout le site,
    est en anglais ; ce cas passe en premier, car Astro lui attribue la langue par défaut. */
export const getLang = (locale: string | undefined, pathname = ''): Lang => {
  if (/^\/404(\/|\.html)?$/.test(pathname)) return 'en';
  if (locale === 'en' || locale === 'fr') return locale;
  return /^\/en(\/|$)/.test(pathname) ? 'en' : defaultLang;
};

const withTrailingSlash = (path: string) => path.replace(/\/?$/, '/');

/** Chemin sans préfixe de langue : « /en/privacy/ » → « /privacy/ ». */
export const stripLang = (pathname: string): string => withTrailingSlash(pathname.replace(/^\/en(?=\/|$)/, '') || '/');

/** Chemin d'une page dans une langue : localizePath('/privacy/', 'en') → « /en/privacy/ ». */
export const localizePath = (path: string, lang: Lang): string => {
  const base = withTrailingSlash(path.startsWith('/') ? path : `/${path}`);
  return lang === defaultLang ? base : `/${lang}${base === '/' ? '/' : base}`;
};

/** Équivalents de la page courante dans chaque langue, ou null si la page n'est pas traduite (404). */
export const getAlternates = (pathname: string): Record<Lang, string> | null => {
  const base = stripLang(pathname);
  if (!bilingualPaths.includes(base)) return null;
  return { fr: localizePath(base, 'fr'), en: localizePath(base, 'en') };
};

/** Locale Open Graph. */
export const ogLocale: Record<Lang, string> = { fr: 'fr_FR', en: 'en_US' };

// Textes communs à toutes les pages (en-tête, pied de page, composants).
export const ui = {
  fr: {
    skipLink: 'Aller au contenu principal',
    homeLabel: 'Stays, accueil',
    mainNav: 'Navigation principale',
    footerNav: 'Pied de page',
    support: 'Assistance',
    privacy: 'Confidentialité',
    press: 'Presse',
    download: 'Télécharger',
    langNav: 'Langue',
    langNames: { fr: 'Français', en: 'English' },
    badgeAlt: 'Télécharger dans l’App Store',
    ctaNote: 'Achat unique, pour iPhone',
    lastUpdated: 'Dernière mise à jour :',
    toc: 'Sommaire',
    dateLocale: 'fr-FR',
    copyAddress: 'Copier l’adresse',
    copied: 'Adresse copiée',
    copiedStatus: 'Adresse e-mail copiée dans le presse-papiers.',
    ogImageAlt: 'Stays, suivi de séjours hôteliers pour iPhone : l’onglet Séjours et la fiche d’un séjour',
  },
  en: {
    skipLink: 'Skip to main content',
    homeLabel: 'Stays, home',
    mainNav: 'Main navigation',
    footerNav: 'Footer',
    support: 'Support',
    privacy: 'Privacy',
    press: 'Press',
    download: 'Download',
    langNav: 'Language',
    langNames: { fr: 'Français', en: 'English' },
    badgeAlt: 'Download on the App Store',
    ctaNote: 'One-time purchase, for iPhone',
    lastUpdated: 'Last updated:',
    toc: 'Contents',
    dateLocale: 'en-US',
    copyAddress: 'Copy address',
    copied: 'Address copied',
    copiedStatus: 'Email address copied to the clipboard.',
    ogImageAlt: 'Stays, hotel stay tracker for iPhone: the Stays tab and a stay page',
  },
} as const;

/** Image de partage (Open Graph, carte X) de chaque langue, dans public/. */
export const ogImage: Record<Lang, string> = { fr: '/og-image.png', en: '/og-image-en.png' };
