# Architecture Technique — JIGIYA COULIBALY GROUP

## 1. Vue d'ensemble
Le site institutionnel de **JIGIYA COULIBALY GROUP** est conçu selon une architecture moderne basée sur **Next.js (App Router)**, **TypeScript** et **Tailwind CSS**, optimisée pour la performance, le référencement naturel (SEO), l'accessibilité (WCAG) et l'évolutivité.

## 2. Stack Technique Retenue
| Couche | Technologie | Rôle |
| :--- | :--- | :--- |
| Framework Web | **Next.js (App Router)** | Rendu hybride (SSG/SSR/RSC), routage, optimisation d'images et SEO |
| Langage | **TypeScript** | Typage statique strict et fiabilité du code |
| UI & Styling | **Tailwind CSS + shadcn/ui** | Design system cohérent, composants accessibles (Radix UI) |
| Icônes | **Lucide Icons (`lucide-react`)** | Icônes vectorielles légères et uniformes |
| Animations | **Framer Motion** | Micro-interactions fluides et transitions maîtrisées |
| Validation | **Zod** | Validation stricte des schémas et des formulaires |
| Internationalisation | **Système i18n JSON (FR/EN)** | Séparation stricte des contenus multilingues (Français par défaut, Anglais) |
| Qualité & Tests | **ESLint, Prettier, Playwright** | Analyse statique, formatage et tests E2E multi-appareils |

> **Note sur les animations 3D / avancées** : Three.js, React Three Fiber et GSAP ont été évalués et écartés pour la phase initiale afin de préserver un score Lighthouse optimal et un temps de chargement minimal. Framer Motion suffit pour des animations institutionnelles élégantes.

## 3. Organisation des Dossiers
```text
jigiya-coulibaly-group/
├── public/
│   ├── images/          # Visuels optimisés (WebP/AVIF)
│   ├── logos/           # Logo officiel JIGIYA COULIBALY GROUP
│   ├── icons/           # Favicons et icônes PWA
│   └── fonts/           # Polices locales si nécessaire (sinon next/font)
├── src/
│   ├── app/             # Routes Next.js App Router & layouts
│   ├── components/      # Composants UI réutilisables (dont ui/ shadcn)
│   ├── sections/        # Sections métier des pages (Hero, Services, Contact...)
│   ├── layouts/         # Structures de mise en page (Header, Footer...)
│   ├── features/        # Modules fonctionnels isolés (ex: future admin)
│   ├── hooks/           # Hooks React personnalisés
│   ├── lib/             # Utilitaires, validation, configuration
│   ├── services/        # Couche d'accès aux API et services externes
│   ├── types/           # Définitions TypeScript globales
│   ├── styles/          # Styles globaux et tokens CSS
│   └── i18n/            # Dictionnaires de traduction (fr.json, en.json) et helpers
├── documentation/       # Documentation technique complète
├── tests/               # Tests E2E Playwright (desktop, mobile, tablette)
├── .env.example         # Modèle de variables d'environnement
├── .gitignore           # Exclusions Git et protection des secrets
└── package.json         # Dépendances et scripts npm
```

## 4. Évolutivité Future (Phase Base de Données & Admin)
Bien que le projet démarre comme un site vitrine statique/hybride sans base de données en production, la couche `src/services/` et `src/features/` est préparée pour intégrer ultérieurement **Supabase** (PostgreSQL, Auth multi-administrateurs, Storage pour images/documents, gestion dynamique des services et demandes clients) sans refonte de l'interface publique.
