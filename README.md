# Portfolio de Thiefaine

Portfolio construit avec Next.js 16, React 19, TypeScript et Tailwind CSS 4.

## Développement

Node.js 24 LTS est requis. La version est déclarée dans `.nvmrc` et dans
`package.json` pour les déploiements Vercel.

```bash
nvm use
npm install
npm run dev
```

Ouvrir http://localhost:3000. La liste des projets se trouve dans
`data/projects.ts` et leurs captures dans `public/icons/projects`.

## Vérification

```bash
npm run lint
npm run typecheck
npm run build
```

`npm run verify` exécute ces trois vérifications dans cet ordre.
`npm start` démarre la version de production après la compilation.

## Déploiement

La branche de production est `main`. Un push déclenche le déploiement Vercel.
Le champ `engines.node` impose Node.js `24.x`, même si une ancienne version est
encore sélectionnée dans les réglages du projet Vercel.

La police Inter est incluse dans `app/fonts`, avec sa licence SIL Open Font
License. La compilation ne dépend pas d'un téléchargement depuis Google Fonts.
