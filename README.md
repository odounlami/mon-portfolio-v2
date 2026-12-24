# Portfolio Oscar Odounlami

Portfolio Next.js en français. Design system d'origine conservé : accueil centré en dégradé bleu nuit, étoiles, parcours alterné, carrousel de compétences et grille homogène de projets, adaptés aux écrans de 320 px à 2 560 px. Les animations restent discrètes ; le carrousel est manuel.

## Développement

Node 24 (voir `.nvmrc`).

```sh
npm ci
npm run dev
npm run lint
npm run typecheck
npm run build
npx playwright install chromium
npm run test:e2e
```

Les tests vérifient le responsive, les images, la navigation mobile, les routes projet, le téléchargement du CV, le formulaire (service simulé) et la préférence de mouvement réduit. Pour utiliser Chromium déjà installé, définir `CHROMIUM_PATH` avec le chemin de l'exécutable.

## Contenu

- Projets : `src/libs/projects-data.ts`
- Parcours : `components/parcours/Parcours.tsx`
- Compétences : `src/data/skills.ts`
- Tokens et responsive : `src/app/globals.css`
- CV public : `public/cv-oscar-odounlami.pdf` (mettre à jour avec le parcours)

Le lien IPPON ouvre la bêta existante ; les fonctionnalités en cours de développement ne sont pas présentées comme livrées. Ne pas publier les identifiants privés ni les coordonnées de tiers dans le CV.
