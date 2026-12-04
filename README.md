# Anas Lafraoui — Portfolio

Portfolio personnel bilingue (FR / EN). Il est construit avec **Next.js 16 (App Router)**, **TypeScript** et **Tailwind CSS 4**, puis exporté en **site 100 % statique**.

## Démarrer

```bash
npm install
cp .env.example .env.local   # puis remplissez les valeurs
npm run dev                  # http://localhost:3000
```

## Remplacer le contenu d'exemple

Tout le contenu se trouve dans **`src/data/`**. Chaque élément à remplacer est marqué `EXEMPLE`.

| Fichier | Contenu |
|---|---|
| `src/data/site.ts` | Nom, titre, bio, ville, photo, CV, email, réseaux, « En ce moment » |
| `src/data/about.ts` | Textes de la page À propos |
| `src/data/experience.ts` | Expériences et formation (dates au format `AAAA-MM`) |
| `src/data/skills.ts` | Compétences par catégorie (`featured: true` = affichée sur l'accueil) |
| `src/data/projects.ts` | Projets et pages de détail |
| `src/content/blog/{fr,en}/*.mdx` | Articles de blog |

Les fichiers à remplacer dans `public/` :
- `public/cv/CV-Anas-Lafraoui.pdf` : votre CV.
- `public/images/` : votre photo. Indiquez ensuite son chemin dans `site.photo`.
- `public/projects/` : les captures de vos projets (ratio 16:10 conseillé).
- `public/og.png` : l'image de partage (1200×630).

Quand tout est remplacé, passez **`demo: false`** dans `src/data/site.ts`. Le bandeau « Contenu d'exemple » disparaît alors.

### Blog
Un article est un fichier `.mdx` avec cet en-tête :

```mdx
---
title: "Titre"
description: "Résumé"
date: "2026-12-04"
category: "SEO"
cover: "/images/cover.jpg"
---
```

Ajoutez `draft: true` pour un brouillon : il est visible avec `npm run dev`, mais jamais publié en production. Créez le même `slug` (nom de fichier) en `fr/` et en `en/`.

## Formulaire de contact

Le formulaire utilise [Web3Forms](https://web3forms.com) (gratuit, sans serveur) :
1. Créez une clé d'accès avec l'email qui doit recevoir les messages.
2. Collez-la dans `.env.local` : `NEXT_PUBLIC_WEB3FORMS_KEY=...`

Côté hébergeur, ajoutez aussi cette variable dans les paramètres du projet.

Le formulaire comprend une validation côté client, un honeypot anti-spam et des messages de succès ou d'erreur.

## Déploiement

```bash
npm run build   # génère le dossier out/
```

**Cloudflare Pages**
- Connectez le dépôt GitHub.
- Build command : `npm run build`.
- Output directory : `out`.
- Variables d'environnement : `NEXT_PUBLIC_SITE_URL` et `NEXT_PUBLIC_WEB3FORMS_KEY`.

**Vercel**
- Importez le dépôt. La détection Next.js est automatique.
- Ajoutez les mêmes variables d'environnement.

Avec Git, chaque `git push` redéploie le site automatiquement.

## Structure

```
src/
├── app/
│   ├── (root)/          # « / » → redirection vers /fr/ ou /en/
│   ├── [locale]/        # toutes les pages (fr, en)
│   ├── global-not-found.tsx, sitemap.ts, robots.ts, globals.css
├── components/          # layout, sections, projects, blog, contact, ui
├── content/blog/        # articles MDX
├── data/                # VOS DONNÉES
├── i18n/                # langues + traductions de l'interface
└── lib/                 # blog, SEO, formatage
```

Les textes de l'interface (boutons, menus) sont dans `src/i18n/dictionaries.ts`.
