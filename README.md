# Portfolio — Abderrahmane Elyes

Portfolio professionnel développé avec **Next.js 14**, **TypeScript**, **Tailwind CSS** et **Framer Motion**.

## 🚀 Démarrage rapide

```bash
# 1. Installer les dépendances
npm install

# 2. Lancer en développement
npm run dev

# 3. Ouvrir dans le navigateur
# http://localhost:3000
```

## 🏗️ Build pour production

```bash
npm run build
npm start
```

## 📁 Structure du projet

```
portfolio/
├── app/
│   ├── globals.css        # Styles globaux + variables CSS
│   ├── layout.tsx         # Layout racine (metadata, fonts)
│   └── page.tsx           # Page principale
├── components/
│   ├── sections/
│   │   ├── Hero.tsx        # Section héro avec animations
│   │   ├── Skills.tsx      # Grille de compétences
│   │   ├── Experience.tsx  # Timeline expérience/formation
│   │   ├── Projects.tsx    # Grille de projets
│   │   └── Contact.tsx     # Section contact
│   ├── ui/
│   │   └── SectionHeader.tsx  # En-tête de section réutilisable
│   ├── CursorGlow.tsx     # Effet glow suivant le curseur
│   ├── Footer.tsx          # Pied de page
│   └── Navbar.tsx          # Navigation responsive
├── lib/
│   ├── data.ts             # ✏️ Toutes les données du portfolio
│   └── utils.ts            # Utilitaire cn()
├── tailwind.config.ts
├── next.config.js
└── tsconfig.json
```

## ✏️ Personnalisation

Toutes les données sont centralisées dans **`lib/data.ts`** :
- `personal` — infos personnelles, email, téléphone, profil
- `stats` — les 3 chiffres clés du hero
- `skills` — compétences et langues
- `experiences` — expériences professionnelles
- `education` — formations
- `projects` — projets réalisés

## 🎨 Stack technique

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS** — styling utilitaire
- **Framer Motion** — animations au scroll et transitions
- **Lucide React** — icônes

## 🌐 Déploiement

### Vercel (recommandé)
```bash
# Installer Vercel CLI
npm i -g vercel

# Déployer
vercel
```

### Netlify
```bash
npm run build
# Déployer le dossier .next/
```
