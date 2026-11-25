# Portfolio — Next.js

Portfolio personnel en français, construit avec Next.js App Router, TypeScript, Tailwind CSS, Framer Motion et next-themes.

## Installation et lancement

```bash
npm install
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000). Vérifier le projet avant déploiement avec :

```bash
npm run typecheck
npm run build
```

## Arborescence

```text
.env.example
.eslintrc.json
.gitignore
next-env.d.ts
next.config.mjs
package.json
postcss.config.mjs
tailwind.config.ts
tsconfig.json
app/
  api/
    contact/route.ts         # Endpoint de contact Resend
  projects/
    [slug]/page.tsx          # Pages de détail de projet
  globals.css
  layout.tsx
  not-found.tsx
  page.tsx                   # Portfolio mono-page
  robots.ts
  sitemap.ts
components/
  about.tsx                  # Présentation et chiffres clés
  contact.tsx                # Formulaire et réseaux
  footer.tsx
  hero.tsx
  journey.tsx
  navbar.tsx
  project-visual.tsx
  projects.tsx               # Galerie et filtres
  providers.tsx              # Thème et préférences Motion
  section-heading.tsx
  skills.tsx
  theme-toggle.tsx
data/
  experience.ts
  profile.ts
  projects.ts
  skills.ts
public/
  favicon.svg
  images/
    og-image.svg
    profile.svg              # Illustration à remplacer par votre portrait
  images/og-image.svg
```

## Personnalisation

- **Nom, accroche, email, réseaux, WhatsApp, CV et domaine** : `data/profile.ts`.
- **Expériences et études** : `data/experience.ts`.
- **Compétences** : `data/skills.ts`. Git est listé comme compétence ; ne gardez que les outils que vous utilisez réellement.
- **Projets, descriptions, technologies et liens de démo/GitHub** : `data/projects.ts`. Les projets d'entreprise sont décrits de façon volontairement générale.
- **Photo** : remplacez `public/images/profile.svg` par votre portrait et adaptez la source dans `components/hero.tsx` (ainsi que son texte alternatif).
- **CV** : placez votre CV PDF dans `public/cv.pdf`.
- **Aperçu de partage** : personnalisez `public/images/og-image.svg`.

Les éléments entre crochets sont des valeurs à remplacer avant publication. Les liens personnels sont des exemples et doivent aussi être mis à jour.

## Formulaire de contact

Le formulaire utilise une route serveur Next.js et Resend. Créez un compte Resend, vérifiez l'adresse d'expédition, puis configurez ces variables localement dans `.env.local` et dans les paramètres Vercel :

```env
RESEND_API_KEY=re_votre_cle
CONTACT_TO_EMAIL=votre-adresse@example.com
CONTACT_FROM_EMAIL=Portfolio <contact@votre-domaine.com>
NEXT_PUBLIC_SITE_URL=https://votre-domaine.com
```

`CONTACT_FROM_EMAIL` doit utiliser un domaine vérifié dans Resend. Sans ces variables, l'API renvoie une erreur explicite et le formulaire indique qu'il n'est pas configuré ; les clés ne sont jamais exposées au navigateur. `.env.example` fournit un modèle sans secret.

## Déploiement sur Vercel depuis GitHub

1. Créez un dépôt GitHub et poussez-y le projet.
2. Connectez-vous à [Vercel](https://vercel.com), sélectionnez **Add New → Project**, puis importez le dépôt.
3. Vercel détecte Next.js automatiquement. Gardez les commandes de build par défaut (`npm run build`).
4. Dans **Settings → Environment Variables**, ajoutez les quatre variables Resend et `NEXT_PUBLIC_SITE_URL`. Ajoutez les variables pour Production et, si souhaité, Preview.
5. Déployez. Ajoutez `cv.pdf`, vérifiez les liens et testez le formulaire sur le domaine de production.

Le déploiement Vercel régénère le site automatiquement à chaque mise à jour de la branche configurée.
