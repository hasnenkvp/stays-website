---
name: Stays
description: Le site de Stays, suivi de séjours à l'hôtel pour iPhone. Les trois cartes de l'icône donnent les couleurs, l'app se montre en grand.
colors:
  canvas: '#ffffff'
  canvas-alt: '#f6f5f1'
  tile: '#f4f3ee'
  card: '#ffffff'
  ink: '#0b0d0c'
  ink-soft: '#52564f'
  accent: '#0d5a36'
  accent-strong: '#083d24'
  accent-tint: '#d9ebe0'
  rule: '#e6e4dd'
  key: '#093a22'
  key-light: '#2b6b4b'
  night: '#03130c'
  night-mid: '#08301e'
  night-glow: '#12563a'
  brass: '#6fd49a'
  brass-strong: '#5cc489'
  brass-deep: '#8a6d33'
  on-brass: '#04210f'
  terracotta: '#94492f'
  cream: '#f2ebdd'
  dark-canvas: '#0e100f'
  dark-canvas-alt: '#161917'
  dark-tile: '#191c1a'
  dark-card: '#212522'
  dark-ink: '#f1f2ee'
  dark-ink-soft: '#a9aea8'
  dark-accent: '#8fd1aa'
  dark-accent-strong: '#b5e4c7'
  dark-accent-tint: '#183626'
  dark-rule: '#2a2e2b'
  dark-cream: '#2c2619'
  dark-cream-ink: '#f4ecdc'
  terracotta-soft: '#fae9e2'
  terracotta-link: '#c9f0d8'
  key-soft: '#c2dccd'
  cream-soft: '#5b4f39'
  dark-cream-soft: '#cdbf9f'
  night-soft: '#bdd3c7'
  bar: '#101311'
  bar-ink: '#d3d8d4'
  contrast-ink: '#000000'
  contrast-ink-soft: '#33362f'
  contrast-accent: '#07381f'
  contrast-accent-strong: '#042415'
  contrast-rule: '#8b8c84'
  contrast-dark-ink-soft: '#dde0da'
  contrast-dark-accent: '#c4f0d4'
  contrast-dark-accent-strong: '#e2f8ea'
  contrast-dark-rule: '#707670'
typography:
  display:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'Helvetica Neue', 'Segoe UI', Roboto, Arial, sans-serif"
    fontSize: 'clamp(2.5rem, 0.9rem + 8vw, 4.75rem)'
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: '-0.03em'
  title:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'Helvetica Neue', 'Segoe UI', Roboto, Arial, sans-serif"
    fontSize: 'clamp(2.125rem, 1.4rem + 3vw, 3.5rem)'
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: '-0.025em'
  heading:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'Helvetica Neue', 'Segoe UI', Roboto, Arial, sans-serif"
    fontSize: 'clamp(1.5rem, 1.25rem + 0.9vw, 2rem)'
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: '-0.018em'
  figure:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'Helvetica Neue', 'Segoe UI', Roboto, Arial, sans-serif"
    fontSize: 'clamp(3.25rem, 2rem + 4.5vw, 5.5rem)'
    fontWeight: 700
    lineHeight: 1
    letterSpacing: '-0.035em'
  fact:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'Helvetica Neue', 'Segoe UI', Roboto, Arial, sans-serif"
    fontSize: 'clamp(1.875rem, 1.4rem + 1.8vw, 2.5rem)'
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: '-0.022em'
  lead:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'Helvetica Neue', 'Segoe UI', Roboto, Arial, sans-serif"
    fontSize: 'clamp(1.125rem, 1.02rem + 0.45vw, 1.375rem)'
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'Helvetica Neue', 'Segoe UI', Roboto, Arial, sans-serif"
    fontSize: '1.0625rem'
    fontWeight: 400
    lineHeight: 1.6
  small:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'Helvetica Neue', 'Segoe UI', Roboto, Arial, sans-serif"
    fontSize: '0.875rem'
    fontWeight: 400
    lineHeight: 1.5
rounded:
  focus: '4px'
  chip: '0.75rem'
  row: '1rem'
  tile: '1.25rem'
  icon: '22.37%'
  pill: '9999px'
spacing:
  gutter: '20px'
  gutter-wide: '32px'
  tile-gap: '16px'
  tile-gap-wide: '28px'
  section: '96px'
  section-wide: '144px'
components:
  button-download:
    backgroundColor: 'linear-gradient(#136a41, #0b4e2f)'
    textColor: '{colors.on-accent}'
    typography: '{typography.small}'
    rounded: '{rounded.pill}'
    height: '44px'
  button-primary:
    backgroundColor: 'linear-gradient(#2b2f2c, #0b0d0c)'
    textColor: '{colors.canvas}'
    rounded: '{rounded.pill}'
    height: '44px'
  tile:
    backgroundColor: '{colors.tile}'
    rounded: '{rounded.tile}'
    padding: '28px'
  float-card:
    backgroundColor: '{colors.card}'
    rounded: '{rounded.tile}'
---

# Design System: Stays

## Overview

**Creative North Star: « Les trois cartes d'accès »**

Une page qui montre l'app au travail. Les couleurs viennent de l'icône (vert clé, laiton, terracotta, plus une crème), la hiérarchie vient d'un gras franc, et les captures sont recadrées pour être lues. La police reste celle du système.

L'accueil raconte un séjour en trois temps : **Avant** (ajout, rappels), **Le jour J** (fiche, Amis, hors ligne), **Après** (Passeport et Stats, sur un chapitre vert nuit). Puis une FAQ courte et la fin « Bon séjour. ». Une barre collée en bas mène aux trois chapitres et surligne celui qui est à l'écran, en CSS seul.

## Colors

- **Neutres :** blanc, encre #0b0d0c, gris secondaire #52564f, deux surfaces claires (#f6f5f1, #f4f3ee). En mode sombre, #0e100f et ses surfaces.
- **Vert clé #093a22 :** tuile Amis, pastilles ; le chapitre de nuit va de #12563a à #03130c.
- **Terracotta #94492f** et **crème #f2ebdd :** une tuile chacun.
- **Accent des liens et du focus :** vert #0d5a36 en clair, vert clair #8fd1aa en sombre et sur les fonds foncés.

### Named Rules

**La règle du vert.** Les accents sont verts, jamais dorés : le bouton Télécharger prend l'accent (#0d5a36 en clair, #8fd1aa en sombre) ; le vert vif (#6fd49a) marque le chapitre en cours et les libellés du Passeport sur fond de nuit.

**La règle des mondes.** Une couleur pleine occupe une tuile ou un chapitre entier, jamais un filet ni un mot. Le texte secondaire y est teinté depuis le fond, jamais gris.

**Contraste accru.** Sous `prefers-contrast: more`, encre, gris, accent et filets se renforcent ; les ombres deviennent un filet net.

## Typography

Pile système Apple, graisses 400 à 700. Titres en 700, serrés (display jusqu'à 76 px, titre de section jusqu'à 56 px, titre de tuile jusqu'à 32 px). Chiffres du Passeport en `figure`, les trois « Aucun… » en `fact`. Les titres s'équilibrent (`text-wrap: balance`) ; un paragraphe reste sous 34rem. Sur les pages de lecture, les h2 prennent la taille `heading`. Ni surtitre, ni capitales espacées.

## Layout

Colonne de 1 080 px au plus, marges de 20 px (32 px dès 640 px). Chapitres : 96 px de vide, 144 px sur grand écran, sans filet. Tuiles sur une colonne, 12 colonnes dès 1 024 px (7 + 5, 12, 7 + 5), écarts de 16 puis 28 px.

## Elevation & Depth

**La lumière vient du haut.** Chaque surface reçoit un reflet de 1 px sur son bord supérieur (`inset 0 1px 0`), et ses ombres ne tombent que vers le bas : pour chaque couche, flou ≤ décalage vertical + |étalement|, rien ne dépasse au-dessus.

- **Flottant (`--shadow-float`) :** filet, reflet, ombre de contact, puis deux couches ambiantes. Pilule d'en-tête, cartes du hero, lignes de rappel.
- **Tuile (`--shadow-tile` + `--tile-edge`) :** plus basse que les cartes : contact court et ombre ambiante douce. Le reflet suit la couleur de la tuile (blanc à 75 % sur les tuiles claires, 10 à 14 % sur le vert et la terracotta, 5 à 7 % en sombre). Le sommaire de la politique de confidentialité est une tuile.
- **Bouton principal (`cta`, `cta-accent`, `cta-ink`) :** dégradé vertical dans la couleur du bouton, plus clair en haut (texte ≥ 6,6:1 sur chaque arrêt), reflet en haut, biseau de 1 px en bas, contact et halo vers le bas. Pressé : il descend de 1 px et l'ombre passe à l'intérieur, en haut (`inset 0 2px 4px`). Transitions de 120 à 150 ms, supprimées sous `prefers-reduced-motion` ; dégradé retiré en couleurs forcées. Le badge App Store reste l'illustration d'Apple, sans effet ajouté.
- **Survol des cartes du hero et des tuiles de l'accueil (`--shadow-float-lift`, `--shadow-tile-lift`) :** la surface monte de 2 px en 280 ms (`cubic-bezier(0.16, 1, 0.3, 1)`) ; l'ombre de contact s'éclaircit, l'ombre ambiante s'allonge et devient plus diffuse, toujours vers le bas. Ces surfaces ne sont pas cliquables : le curseur reste la flèche. Rien ne bouge avec « Réduire les animations » ni sur écran tactile.
- **Contraste accru :** toutes ces ombres deviennent un filet net.

Les mockups reçoivent une seule ombre, la même partout (`.phone-shadow`, en `box-shadow` : pas de filtre `drop-shadow` sur les grandes images).

## Components

- **En-tête :** pilule de verre (86 %, floutée), centrée dès 768 px ; logo, Assistance, Confidentialité, FR / EN, « Télécharger » dans la couleur d’accent verte. Fond plein sous `prefers-reduced-transparency`. 80 px de haut avec ses marges.
- **Hero, d’abord sur téléphone :** titre en deux lignes, chapeau d’une phrase, badge Apple officiel (jamais recoloré), puis l’iPhone Séjours, grand (78 % de la largeur, 19rem au plus), coupé en bas, rien par-dessus. Dès 1 024 px seulement, quatre cartes l’entourent sans le couvrir ; elles ne montrent que des fonctions réelles.
- **Mockups :** toujours un iPhone avec son cadre, de face et droit, jamais incliné. Un même cadre prune en clair et en sombre (`src/assets/images/app/`, 1470 × 3000). Dans les tuiles fiche et Amis, le téléphone est grand et coupé par le bord inférieur (`.peek`) ; au chapitre de nuit, Passeport et tampons se tiennent côte à côte, décalés en hauteur.
- **Barre des chapitres :** absente sur téléphone et au premier écran ; dès 768 px, pilule sombre (#101311), liens de 44 px, chapitre en cours en vert vif via `view-timeline` ; neutre sans prise en charge.
- **Boutons :** pilules de 44 px ; principal encre, secondaire à filet.
- **FAQ :** `<details>` natifs entre filets.
- **Fin :** les trois cartes de l'icône (`stays-cards.png`), « Bon séjour. », badge App Store.

## Motion

Un seul mouvement d'entrée : les cartes sortent de derrière le téléphone. Le reste : transitions de 150 ms et surlignage de la barre au défilement. Tout mouvement est coupé sous `prefers-reduced-motion`.

## Do's and Don'ts

- **Do** montrer des captures réelles dans leur cadre d'iPhone, assez grandes pour être lues ; signaler les données d'exemple.
- **Do** garder le badge App Store officiel d'Apple.
- **Do** donner 44 px de cible à tout ce qui se touche, avec un focus visible.
- **Don't** ajouter de bouton de thème, de JavaScript de thème, de cookie ni de stockage local.
- **Don't** utiliser de doré pour un accent : boutons, liens, focus et chapitre en cours restent verts.
- **Don't** annoncer ce que l'app ne fait pas : pas de synchronisation iCloud des séjours, pas de suivi de points, pas d'import depuis les mails, aucun logo de groupe hôtelier.
- **Don't** inventer d'avis, de note, de presse ni de chiffre d'utilisateurs.
