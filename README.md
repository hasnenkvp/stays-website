# staysapp.fr

Site officiel de **Stays**, carnet de séjours à l'hôtel pour iPhone. Site statique en français et en anglais, construit avec
[Astro](https://astro.build/) et [Tailwind CSS](https://tailwindcss.com/), publié sur GitHub Pages au domaine
`staysapp.fr`.

## Pages

Le français est à la racine, l'anglais sous `/en/`. Chaque page traduite annonce ses deux versions (`hreflang`) et
l'en-tête propose un sélecteur FR / EN.

| URL (FR / EN)                | Fichier                                            | Rôle                                                                    |
| ---------------------------- | -------------------------------------------------- | ----------------------------------------------------------------------- |
| `/` · `/en/`                 | `src/components/pages/HomePage.astro`              | Présentation de l'app                                                   |
| `/support/` · `/en/support/` | `src/components/pages/SupportPage.astro`           | Assistance (URL d'assistance App Store Connect)                         |
| `/press/` · `/en/press/`     | `src/components/pages/PressPage.astro`             | Presse : fiche technique, textes à citer, press kit, contact, vidéos    |
| `/privacy/` · `/en/privacy/` | `src/pages/privacy.md` · `src/pages/en/privacy.md` | Politique de confidentialité (URL de confidentialité App Store Connect) |
| `/404.html`                  | `src/pages/404.astro`                              | Page introuvable, entièrement en anglais (en-tête et pied compris)      |

Les fichiers de `src/pages/` et `src/pages/en/` ne font qu'appeler le composant de page avec sa langue. Les textes
communs (en-tête, pied de page, composants) sont dans `src/i18n.ts`.

Les sections 1 à 7 de la politique reprennent mot pour mot la politique intégrée à l'app (version 1.0 (36),
`PrivacyPolicyView.swift`, `PrivacyWording.swift` et leur traduction dans `Localizable.xcstrings`). Toute modification
de fond se fait d'abord dans l'app, puis est reportée dans les deux langues, date de mise à jour comprise
(`lastUpdated` dans l'en-tête des fichiers).

Captures : `src/assets/images/app/fr/` et `src/assets/images/app/en/`, une version claire (`-light`) et une sombre
(`-dark`) de chaque écran, plus la page de tampons (`06-tampons.png`, une seule version) : iPhone de face avec son
cadre, fond transparent, 1470 × 3000, sans ombre (elle vient du CSS, `.phone-shadow`). Les versions claires sont les
mockups de `~/Developer/stays-appstore-assets/mockups/`. Les versions sombres et les tampons reprennent le même cadre
autour des captures 1320 × 2868 (sombres : `~/Developer/STAYA-iOS/docs/app-store/captures-site/` ; tampons :
`stays-appstore-assets/captures-6.9/`), écran posé à 75 × 66 px. L'origine de chaque image est inscrite dans le PNG.

Images de partage : `public/og-image.png` (FR) et `public/og-image-en.png` (EN), 1200 × 630, composées des mockups
Séjours (clair) et fiche (sombre).

Press kit : `public/press/stays-press-kit.zip` (icône 3072 px, visuel d'en-tête, 5 captures FR et 5 EN, copiés de
`~/Developer/stays-appstore-assets/`) ; les aperçus de la page sont dans `src/assets/images/press/`. À régénérer
ensemble si ces visuels changent. Vidéos de démo : déposer les fichiers `.mp4` dans `public/press/videos/`, puis
commiter et pousser ; la section apparaît dès qu'il y en a au moins un, dans l'ordre des noms de fichiers.

## Réglages du site

- `src/config/stays.ts` : adresses e-mail (dont le contact presse), identifiant et lien App Store, badges App Store par
  langue, questions fréquentes (FR et EN).
- `src/i18n.ts` : langues, chemins traduits, textes communs, images de partage.
- `src/config.yaml` : nom, domaine, métadonnées par défaut, langue, thème.
- `src/navigation.ts` : liens de l'en-tête et du pied de page.
- `src/components/CustomStyles.astro` : palette claire et sombre, polices.

## Développement

Node 22 ou plus récent.

```bash
npm ci            # installation
npm run dev       # serveur local sur http://localhost:4321
npm run build     # génère dist/
npm run preview   # sert dist/
npm run check     # astro check, ESLint, Prettier
```

## Publication

Le workflow `.github/workflows/deploy.yml` construit et publie le site sur GitHub Pages à chaque push sur `main`.
`.github/workflows/actions.yaml` lance les vérifications et le build sur les pull requests vers `main`.

## Origine

Le socle technique vient du gabarit [AstroWind](https://github.com/arthelokyo/astrowind) (licence MIT, voir
`LICENSE.md`). Les pages, composants et contenus de démonstration ont été retirés ; il reste l'intégration de
configuration (`vendor/integration`) et quelques utilitaires.
