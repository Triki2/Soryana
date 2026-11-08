# Soryana — Spécialités libanaises

Site vitrine de démonstration (one-page) pour le restaurant **Soryana**, en Tunisie.
Angular 22 · composants standalone · TypeScript · SCSS. Aucune dépendance en dehors d'Angular.

## Lancer le projet

```bash
npm install
npm start            # http://localhost:4200 (ou: npx ng serve --port 4455)
npm run build        # version de production dans dist/soryana/browser
```

Node 24 portable disponible dans `C:\Users\Dell\tools\node-v24.20.0-win-x64` si `node` n'est pas dans le PATH :

```powershell
$env:Path = "C:\Users\Dell\tools\node-v24.20.0-win-x64;" + $env:Path
```

## Personnaliser après le rendez-vous

| À modifier | Fichier |
|---|---|
| Téléphone, WhatsApp, e-mail, adresse, horaires, réseaux, carte Google Maps | `src/app/config/site.config.ts` |
| Masquer les pastilles « démo » | `SITE.demoMode = false` dans le même fichier |
| Menu : catégories, plats, descriptions, prix | `src/app/data/menu.data.ts` |
| Textes éditoriaux, incontournables, galerie, navigation | `src/app/data/site-content.ts` |
| Photos (chemins + textes alternatifs) | `src/app/data/images.ts` et `public/images/` |
| Logo temporaire | `src/app/shared/logo/logo.component.ts` |
| Couleurs et typographies | `src/styles.scss` (variables `:root`) |

Les informations non communiquées valent `null` : le site affiche alors « à confirmer » au lieu d'une donnée inventée.
Le bouton WhatsApp fonctionne même sans numéro (le visiteur choisit le destinataire) ; le bouton « Appeler » n'apparaît qu'une fois le numéro renseigné.

## Contenu de démonstration

- **Menu** : plats typiques de la cuisine libanaise proposés comme exemples, prix non renseignés (`— DT`).
- **Photos** : photos d'illustration sous licence Pexels (voir `public/images/CREDITS.md`). Elles ne représentent pas le restaurant. Pour les remplacer, garder les mêmes noms de fichiers.
- **Textes** : décrivent l'esprit de la table libanaise, sans affirmation sur l'histoire ou les produits du restaurant.
- **Indexation** : la démo est en `noindex` (`src/index.html` et `public/_headers`) — à retirer à la mise en ligne.

## Structure

```
src/app/
  config/site.config.ts      configuration centrale
  data/                      menu, contenus, registre d'images
  models/                    types TypeScript
  sections/                  header, hero, intro, signature, menu, atmosphere,
                             gallery, contact, footer, mobile-cta
  shared/                    icônes, image résiliente, logo, apparition, pastille démo
```
