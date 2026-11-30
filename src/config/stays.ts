// Réglages propres à Stays, lus par les pages et composants du site.
import type { Lang } from '~/i18n';

// URL de la fiche App Store de Stays : À REMPLACER au lancement par la vraie adresse
// (App Store Connect > Informations sur l'app > Identifiant Apple, au format id1234567890).
// Tant que l'identifiant fictif id0000000000 est présent, le build affiche un avertissement
// et les données structurées n'annoncent pas de lien de téléchargement.
export const APP_STORE_URL = 'https://apps.apple.com/fr/app/stays/id0000000000';
export const isAppStoreUrlPlaceholder = APP_STORE_URL.includes('id0000000000');
if (isAppStoreUrlPlaceholder && import.meta.env.PROD) {
  console.warn('[stays] APP_STORE_URL contient encore l’identifiant fictif id0000000000 (src/config/stays.ts).');
}

/** Fiche App Store : boutique française en français ; sans pays en anglais (Apple choisit la boutique du visiteur). */
export const getAppStoreUrl = (lang: Lang) =>
  lang === 'fr' ? APP_STORE_URL : APP_STORE_URL.replace('/fr/app/', '/app/');

/** Badge officiel Apple de chaque langue (Apple Marketing Tools), dans public/, et sa largeur pour 40 de haut. */
export const appStoreBadge: Record<Lang, { src: string; width: number }> = {
  fr: { src: '/app-store-badge-fr.svg', width: 127 }, // Apple, FR, noir (100517)
  en: { src: '/app-store-badge-en.svg', width: 120 }, // Apple, US-UK, noir (092917)
};

type FaqItem = { q: string; a: string };

export const stays = {
  siteUrl: 'https://staysapp.fr',
  appStoreUrl: APP_STORE_URL,
  appStoreId: '', // identifiant numérique de l'app (sans « id ») : active la bannière Safari apple-itunes-app
  supportEmail: 'support@staysapp.fr',
  privacyEmail: 'privacy@staysapp.fr', // contact « données personnelles » de la politique de confidentialité
  // Délai de réponse annoncé sur /support/ et dans la politique.
  supportResponseTime: { fr: '5 jours ouvrés', en: '5 business days' } satisfies Record<Lang, string>,
};

// Questions fréquentes de /support/. Chaque réponse doit rester conforme à la politique de confidentialité
// (src/pages/privacy.md et src/pages/en/privacy.md).
export const supportFaq: Record<Lang, FaqItem[]> = {
  fr: [
    {
      q: 'Stays lit-elle mes mails ou mes comptes de réservation ?',
      a: 'Non. Vous ajoutez chaque séjour vous-même : cherchez l’hôtel, choisissez les dates, complétez ce qui vous est utile. Stays n’accède ni à vos mails, ni à vos comptes de réservation.',
    },
    {
      q: 'Stays est-elle une application de réservation ?',
      a: 'Non. Stays ne propose aucune réservation. Elle sert à suivre et retrouver vos séjours, où que vous les ayez réservés.',
    },
    {
      q: 'Où sont stockées mes données et mes photos ?',
      a: 'Sur votre iPhone, et dans sa sauvegarde iCloud si vous l’avez activée. Elles ne sont pas synchronisées entre vos appareils. Stays n’exploite aucun serveur et n’a pas accès à vos séjours. Seule la fonction Amis, si vous l’utilisez, passe par votre iCloud.',
    },
    {
      q: 'Que voit un ami avec qui je partage mes séjours ?',
      a: 'Une fois sa demande acceptée, il voit vos séjours non annulés : hôtel, ville, pays, emplacement, marque, dates, et heures si vous les avez précisées. Jamais vos prix, photos, notes ni références de réservation. Amis demande iOS 26 et iCloud.',
    },
    {
      q: 'Comment effacer mes données ?',
      a: 'Dans les Réglages de l’app, section « Effacement des données », touchez « Effacer toutes mes données ». Les séjours, photos, notes et réglages de l’iPhone sont effacés, et vos données Amis sont supprimées d’iCloud. Les exports déjà enregistrés ne sont pas concernés.',
    },
    {
      q: 'Combien coûte Stays ?',
      a: 'Stays est un achat unique sur l’App Store, sans abonnement ni publicité. Le prix de votre pays est indiqué sur sa fiche App Store.',
    },
    {
      q: 'Puis-je exporter mes séjours ?',
      a: 'Oui, à tout moment, au format CSV depuis les Réglages de l’app. Le fichier contient vos séjours et peut être réimporté ; les photos et les notes n’y figurent pas.',
    },
  ],
  en: [
    {
      q: 'Does Stays read my email or my booking accounts?',
      a: 'No. You add each stay yourself: search for the hotel, pick the dates, fill in what’s useful to you. Stays has no access to your email or your booking accounts.',
    },
    {
      q: 'Is Stays a booking app?',
      a: 'No. Stays doesn’t book anything. It helps you track and find your stays, wherever you booked them.',
    },
    {
      q: 'Where are my data and photos stored?',
      a: 'On your iPhone, and in its iCloud Backup if you’ve turned it on. They aren’t synced between your devices. Stays doesn’t operate any server and has no access to your stays. Only the Friends feature, if you use it, goes through your iCloud.',
    },
    {
      q: 'What does a friend see when I share my stays?',
      a: 'Once you accept their request, they see your non-cancelled stays: hotel, city, country, location, brand, dates, and times if you set them. Never your prices, photos, notes or booking references. Friends requires iOS 26 and iCloud.',
    },
    {
      q: 'How do I erase my data?',
      a: 'In the app’s Settings, under “Data erasure”, tap “Erase All My Data”. The stays, photos, notes and settings on your iPhone are erased, and your Friends data is deleted from iCloud. Exports you’ve already saved aren’t affected.',
    },
    {
      q: 'How much does Stays cost?',
      a: 'Stays is a one-time purchase on the App Store, with no subscription and no ads. The price for your country is shown on its App Store page.',
    },
    {
      q: 'Can I export my stays?',
      a: 'Yes, at any time, as a CSV file from the app’s Settings. The file contains your stays and can be imported again; photos and notes aren’t included.',
    },
  ],
};

// FAQ courte de l'accueil. Chaque réponse doit rester conforme à la politique de confidentialité.
export const homeFaq: Record<Lang, FaqItem[]> = {
  fr: [
    {
      q: 'Sur quels appareils fonctionne Stays ?',
      a: 'Sur iPhone, avec iOS 18.6 ou une version plus récente. L’app est en français et en anglais. La fonction Amis demande iOS 26 et iCloud.',
    },
    {
      q: 'Combien coûte Stays ?',
      a: 'Stays est un achat unique sur l’App Store, sans abonnement ni publicité. Le prix de votre pays est indiqué sur sa fiche App Store.',
    },
    {
      q: 'Stays fonctionne-t-elle sans connexion ?',
      a: 'Oui pour vos séjours : ils sont enregistrés sur l’iPhone et s’ouvrent hors ligne. La recherche d’hôtels, les cartes et la fonction Amis demandent une connexion.',
    },
    {
      q: 'Où sont stockées mes données ?',
      a: 'Sur votre iPhone, et dans sa sauvegarde iCloud si vous l’avez activée. Stays n’exploite aucun serveur et ne revend aucune donnée. Seule la fonction Amis, si vous l’utilisez, passe par votre iCloud.',
    },
    {
      q: 'Stays fonctionne-t-elle avec tous les hôtels ?',
      a: 'Oui. Cherchez l’hôtel dans Plans : Stays complète la ville, le pays, la marque et le programme de fidélité quand il les reconnaît. Un hôtel indépendant s’ajoute aussi, au besoin à la main.',
    },
    {
      q: 'Stays lit-elle mes mails ou mes comptes de réservation ?',
      a: 'Non. Vous ajoutez chaque séjour vous-même, ou importez un historique depuis un fichier CSV. Stays n’accède ni à vos mails, ni à vos comptes de réservation.',
    },
  ],
  en: [
    {
      q: 'Which devices does Stays run on?',
      a: 'iPhone, with iOS 18.6 or later. The app is in English and French. The Friends feature requires iOS 26 and iCloud.',
    },
    {
      q: 'How much does Stays cost?',
      a: 'Stays is a one-time purchase on the App Store, with no subscription and no ads. The price for your country is shown on its App Store page.',
    },
    {
      q: 'Does Stays work offline?',
      a: 'Your stays do: they’re stored on your iPhone and open without a connection. Hotel search, maps and the Friends feature need a connection.',
    },
    {
      q: 'Where is my data stored?',
      a: 'On your iPhone, and in its iCloud Backup if you’ve turned it on. Stays doesn’t operate any server and doesn’t sell any data. Only the Friends feature, if you use it, goes through your iCloud.',
    },
    {
      q: 'Does Stays work with every hotel?',
      a: 'Yes. Search for the hotel in Apple Maps: Stays fills in the city, country, brand and loyalty program when it recognizes them. Independent hotels can be added too, by hand if needed.',
    },
    {
      q: 'Does Stays read my email or my booking accounts?',
      a: 'No. You add each stay yourself, or import a history from a CSV file. Stays has no access to your email or your booking accounts.',
    },
  ],
};
