---
title: 'Politique de confidentialité'
description: "Politique de confidentialité de Stays, app iPhone, et du site staysapp.fr : données enregistrées sur l'iPhone, Apple Plans, fonction Amis, « Effacer toutes mes données » et droits RGPD."
lastUpdated: '2026-11-30'
layout: '~/layouts/MarkdownLayout.astro'
---

<!-- Sections 1 à 7 : texte de la politique intégrée à l'app, version 1.0 (36), mot pour mot
     (STAYA/Features/Settings/PrivacyPolicyView.swift et PrivacyWording.swift, synchronisation inactive).
     Toute modification se fait d'abord dans l'app, puis ici et dans src/pages/en/privacy.md. -->

Cette politique s'applique à l'application iPhone Stays et au site staysapp.fr. Les sections 1 à 7 reprennent le texte affiché dans l'application ; les sections 8 et 9 concernent le site et vos recours.

## 1. Éditeur et principe de confidentialité

Stays est développé par Hasnen Nourah (personne physique domiciliée en France).

L'application est conçue selon le principe du strict respect de la vie privée (privacy-by-design) et d'un fonctionnement local prioritaire (local-first) :

- Aucune création de compte auprès de l'éditeur n'est requise.
- Aucun outil de pistage, de profilage publicitaire ou de mesure d'audience tiers n'est intégré.
- L'éditeur n'exploite aucun serveur applicatif propre destiné à collecter, analyser ou monétiser vos séjours.
- Aucun achat intégré ni abonnement : Stays ne traite aucune donnée de paiement.

## 2. Données stockées sur votre appareil

Vos données principales sont créées et enregistrées sur votre appareil, dans la base privée de Stays :

- Séjours hôteliers, dates, villes, pays, types de chambre et devises.
- Notes personnelles, mentions de souvenirs et photos personnelles.

Sauvegarde de l'appareil : si vous avez activé la sauvegarde iCloud de votre appareil (ou une sauvegarde sur ordinateur), iOS inclut les données de Stays dans cette sauvegarde, gérée par Apple. Stays n'y a pas accès.

Elles ne sont pas synchronisées entre vos appareils.

Hors ces cas, ces données ne quittent pas votre appareil, sauf si vous exportez un fichier CSV ou si vous utilisez Amis : seuls les champs décrits en section 4 sont alors partagés.

## 3. Services de cartographie Apple Plans

Pour la recherche d'établissements et l'affichage des cartes, Stays utilise exclusivement les API natives Apple MapKit :

- La recherche transmet vos termes textuels directement aux serveurs sécurisés d'Apple.
- Stays ne collecte et ne sollicite jamais la géolocalisation GPS en temps réel de votre appareil.

## 4. Amis : partage de vos séjours

### Facultatif et désactivé par défaut

Amis est disponible à partir d'iOS 26. Rien n'est publié tant que vous n'avez pas saisi votre prénom à la première ouverture de l'onglet Amis : un code à 6 chiffres est alors créé et publié avec ce prénom. Un séjour n'est lisible par une personne qu'après votre acceptation de sa demande.

### Informations de séjour partagées

Une fois une demande acceptée, tous vos séjours non annulés (passés, en cours, à venir) sont lisibles par cet ami, et les siens par vous : nom de l'hôtel, ville, pays, position et fuseau de l'hôtel, marque, groupe, étoiles, dates, heures si précisées, et deux identifiants techniques sans signification.

### Jamais transmis

Prix, devise et toute donnée financière, photos, notes, souvenirs, références de réservation, chambre, plateforme, voyageurs, avantages, conditions d'annulation et comptes de fidélité.

### Profil public et code ami

Votre code (6 chiffres, qui peut donc être deviné : une demande n'ouvre rien sans votre acceptation), le prénom ou pseudo choisi et l'adresse technique de votre partage sont publiés dans la base publique du conteneur iCloud de Stays. Toute personne utilisant Stays et connaissant votre code ou l'identifiant technique de votre profil peut les lire, ainsi que l'identifiant opaque du compte qui les a créés. Cette adresse ne donne accès à aucun séjour sans votre acceptation. L'éditeur a techniquement accès à cette base, administrée avec les outils d'Apple.

### Identifiants iCloud reçus avec une demande

Lorsqu'une personne vous envoie une demande, Apple CloudKit transmet à votre appareil son nom et son e-mail ou téléphone iCloud, selon le cas. Il en va de même pour vos informations quand vous envoyez une demande, même si elle est refusée. Stays ne les affiche pas, ne les enregistre pas et ne les inscrit dans aucun journal : elles restent en mémoire le temps de traiter la demande. L'application rattache une demande à un profil grâce à une empreinte de l'identifiant opaque du compte. N'envoyez une demande qu'à une personne de confiance.

### Où sont les données

Vos séjours partagés sont dans votre espace iCloud personnel et comptent dans votre stockage iCloud. Sur votre appareil restent votre code, votre prénom, et le prénom, le code et l'adresse de partage de vos amis. Les séjours de vos amis ne sont gardés qu'en mémoire. Stays n'exploite aucun serveur propre.

### Notifications

Une fois votre code créé et avec votre accord, CloudKit peut vous envoyer une alerte neutre (« Amis : une demande d'ami ou une réponse vous attend. ») par le service de notifications d'Apple. Quand Stays est actif, il la remplace par une notification locale plus précise, créée sur votre appareil, qui peut contenir le prénom de l'ami concerné. Le jeton est géré par iOS et CloudKit, Stays ne le lit pas. Ces alertes n'ont ni garantie de délai ni garantie d'arrivée.

### Contrôle et suppression

Le retrait d'un ami coupe l'accès dans les deux sens et efface la copie de ses séjours ; ce qui a déjà été vu ne peut pas être repris. « Effacer toutes mes données » (Réglages) supprime votre profil public, votre code, votre zone de séjours et votre partage, quitte les partages reçus et vérifie le résultat par relecture, puis efface les données de cet iPhone (voir section 6).

### Blocage et signalement

« Bloquer » refuse une demande et bloque la personne sur votre partage par le mécanisme de CloudKit ; ses demandes suivantes sont écartées. « Retirer et bloquer » retire un ami dans les deux sens puis refuse d'office sa prochaine demande. « Signaler » prépare un courriel vers [support@staysapp.fr](mailto:support@staysapp.fr), que vous envoyez vous-même : il contient le code et le prénom affiché de la personne, le motif et vos précisions, sans séjour ni identité iCloud. Chaque signalement est examiné par l'éditeur sous 5 jours ouvrés, qui peut supprimer le profil public concerné ; les courriels sont conservés 12 mois.

### Ancienne version du partage (Friends)

Si vous avez utilisé l'ancienne fonction Friends, ses données restent dans votre iCloud jusqu'à leur suppression : « Effacer toutes mes données » (Réglages) les recherche, les supprime, vérifie qu'il n'en reste rien et quitte les anciens partages reçus.

## 5. Notifications

Toutes les notifications demandent votre accord préalable dans iOS et se désactivent dans les Réglages de l'iPhone.

- Rappels de séjour : programmés sur votre appareil (rappels par défaut et rappels personnalisés choisis dans Réglages › Rappels, désactivables séjour par séjour). Rien n'est envoyé hors de l'appareil.
- Amis : voir la section 4.

## 6. Droits et portabilité (RGPD)

Conformément à la réglementation européenne sur la protection des données :

- Portabilité : vous pouvez exporter vos séjours au format CSV à tout moment depuis les Réglages.
- Effacement : le bouton « Effacer toutes mes données » (Réglages, section « Effacement des données ») efface les séjours, photos, notes et réglages de cet iPhone, arrête le partage Amis (profil public, code, séjours partagés, partages reçus) et supprime vos données Amis et vos anciennes données Friends dans iCloud. Les données de l'iPhone ne sont effacées qu'une fois la suppression dans iCloud vérifiée ; sans connexion, vous pouvez effacer cet iPhone seul, puis relancer plus tard pour iCloud. Les exports déjà enregistrés ne sont pas concernés.

## 7. Contact

Pour toute question relative à la protection de vos données personnelles :

- E-mail dédié : [privacy@staysapp.fr](mailto:privacy@staysapp.fr)
- Assistance générale : [support@staysapp.fr](mailto:support@staysapp.fr)

## 8. Site staysapp.fr

- Hébergement : le site est hébergé par GitHub Pages (GitHub, Inc.). À chaque visite, l'hébergeur reçoit les données techniques nécessaires à l'envoi des pages : adresse IP, date et heure, navigateur.
- Aucun cookie, aucun outil de mesure d'audience, aucun script de pistage.
- Le site n'enregistre rien dans votre navigateur (ni cookie, ni `localStorage`).

## 9. Réclamation

Si vous estimez, après nous avoir contactés, que vos droits ne sont pas respectés, vous pouvez adresser une réclamation à la CNIL (Commission nationale de l'informatique et des libertés) : [www.cnil.fr](https://www.cnil.fr/).
