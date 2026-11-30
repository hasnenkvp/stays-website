# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Voyageurs qui séjournent souvent à l'hôtel, en France et à l'étranger, et réservent sur plusieurs plateformes (Booking, Airbnb, sites des chaînes, réservation directe). Ils visitent staysapp.fr depuis leur iPhone ou leur Mac pour comprendre ce que fait l'app avant de l'installer. App Review et la CNIL lisent aussi /privacy/ et /support/.

## Product Purpose

Stays est une app iPhone : un passeport hôtelier numérique et un carnet de séjours. Elle réunit au même endroit les informations de chaque séjour, quel que soit le site de réservation, pour les retrouver sans chercher dans ses mails. Le site présente l'app, publie la politique de confidentialité et la page d'assistance exigées par l'App Store.

## Positioning

Un carnet personnel, pas une app de réservation : on ajoute ses séjours soi-même, Stays ne lit ni les mails ni les comptes de réservation, et rien ne passe par un serveur de l'éditeur. L'utile (tout retrouver le jour J, partager ses séjours avec ses amis) va avec l'agréable (le Passeport et ses statistiques de voyage).

## Operating Context

- Le jour J : arrivée à l'hôtel, besoin de l'adresse, de l'heure d'arrivée, de la référence, du numéro de l'établissement.
- Entre amis : voyage à plusieurs (exemple de référence : la Grèce), où un seul a réservé ; avec Amis, chacun voit les séjours de l'autre dans l'app.
- Après coup : le Passeport compte nuits, pays, villes, hôtels et années, avec un globe des séjours.

## Capabilities and Constraints

- iPhone uniquement, iOS 18.6 minimum, en français et en anglais (depuis la build 35).
- Amis : facultatif, demande iOS 26 et iCloud ; partage hôtel, ville, pays, emplacement, dates et heures, jamais prix, photos, notes ni références.
- Payante : achat unique sur l'App Store (prix non affiché sur le site), aucun achat intégré, aucun abonnement, aucune publicité.
- Export CSV depuis les Réglages.
- Partage : le Passeport crée une image à partager (rapport de nuits, passeport), enregistrable dans Photos.
- Le site sort en même temps que l'app sur l'App Store : pas de bêta, de TestFlight ni de liste d'attente. Le badge App Store pointe vers `APP_STORE_URL` (`src/config/stays.ts`), à remplacer par la vraie fiche au lancement ; tant que l'identifiant fictif `id0000000000` est présent, le build l'indique.
- Programme de fidélité : la fiche d'un séjour indique le programme de l'hôtel (reconnu d'après son nom, ou choisi à la main). Aucun compte, point ni statut de fidélité n'est suivi.
- Effacement : un seul bouton, « Effacer toutes mes données » (« Erase All My Data »), dans Réglages › Effacement des données.
- Logos de groupes hôteliers : absents de la build Distribution et des captures V2 ; le site n'en montre ni n'en annonce aucun.
- Ce que l'app ne fait pas (à ne jamais annoncer) : synchronisation iCloud des séjours (ils restent sur l'iPhone ; seule la fonction Amis passe par iCloud), suivi de points ou de statut de fidélité, import depuis les mails ou les comptes de réservation (l'import se fait depuis un fichier CSV).
- Ajout rapide : la recherche d'hôtel via Plans complète la ville, le pays et la chaîne ; un hôtel indépendant s'ajoute à la main.
- Stats : nuits, pays, villes, hôtels et années, drapeaux, nuits par mois ; « Afficher le passeport » ouvre le Passeport illustré (couverture, carte, pages de tampons).
- Rappels (avec accord) : fin de l'annulation gratuite, jour d'arrivée, jour du départ.
- Site : Astro statique sur GitHub Pages, en français (racine) et en anglais (/en/) : accueil, /privacy/, /support/ dans les deux langues, et une 404 ; aucune bibliothèque d'animation.

## Brand Commitments

- Nom : Stays. Éditeur : Hasnen Nourah.
- Ton : luxe discret, précis et épuré, pour des voyageurs fréquents et passionnés d'hôtellerie ; français naturel et factuel, sans superlatif ni jargon marketing. Aucun concurrent n'est cité sur le site.
- Le site suit le mode clair ou sombre du système, en CSS seul : ni bouton de thème, ni JavaScript de thème. Le site n'enregistre rien dans le navigateur (ni cookie, ni `localStorage`).
- Les sections 1 à 7 de /privacy/ (et /en/privacy/) reprennent mot pour mot la politique intégrée à l'app ; elles ne changent qu'après l'app. Le lien vers la CNIL reste valide.
- Ton : faits concrets, phrases courtes, sans superlatif ni formule générique.

## Evidence on Hand

- Captures V2 de la version 1.0 (36), sans logo de groupe, en français et en anglais, en clair et en sombre (données d'exemple) : `src/assets/images/app/fr/` et `src/assets/images/app/en/` (Séjours, fiche séjour, Stats, Passeport, Amis), en mockups d'iPhone (cadre et ombre compris) dans les deux modes.
- Icône : celle de la build 36 (pile de cartes, `STAYA/AppIcon.icon`), rendue en 1024 px par `ictool`. Carré plein dans `src/assets/images/stays-icon.png` (logo et fin d'accueil, coins iOS en CSS), `public/stays-logo.png` (données structurées) et `src/assets/favicons/apple-touch-icon.png` ; favicons aux coins iOS dans `src/assets/favicons/`.
- Badges App Store : `public/app-store-badge-fr.svg` (officiel Apple) et `public/app-store-badge-en.svg` (officiel Apple, US-UK), badges noirs fournis par Apple.
- Aucun avis, aucune note, aucun chiffre d'utilisateurs, aucune presse : n'en inventer aucun.

## Product Principles

1. Montrer l'app telle qu'elle est : les captures prouvent, le texte explique.
2. Ne rien promettre que l'app ne fait pas, et rester aligné mot pour mot avec la politique de confidentialité.
3. La vie privée est un fait, pas un argument : on dit ce qui reste sur l'iPhone et ce qui passe par iCloud.

## Accessibility & Inclusion

WCAG 2.2 AA : contrastes, focus clavier visible, cibles tactiles de 44 px, respect de prefers-reduced-motion, prefers-reduced-transparency et prefers-contrast.
