# Dépendances du Projet — JIGIYA COULIBALY GROUP

## 1. Dépendances Principales (Production)
| Package | Rôle |
| :--- | :--- |
| `next` | Framework React full-stack (App Router, SSR/SSG, optimisation SEO & images) |
| `react` / `react-dom` | Bibliothèque d'interface utilisateur |
| `lucide-react` | Collection d'icônes vectorielles légères et cohérentes |
| `framer-motion` | Moteur d'animations déclaratives fluides |
| `clsx` & `tailwind-merge` | Composition conditionnelle et fusion intelligente des classes Tailwind (pour `shadcn/ui`) |
| `class-variance-authority` | Gestion des variantes de composants UI (`shadcn/ui`) |
| `zod` | Validation stricte des données et formulaires |

## 2. Dépendances de Développement
| Package | Rôle |
| :--- | :--- |
| `typescript` | Typage statique strict |
| `@types/node`, `@types/react`, `@types/react-dom` | Définitions de types TypeScript |
| `tailwindcss` / `@tailwindcss/turbopack` | Framework CSS utilitaire |
| `eslint` / `eslint-config-next` | Analyse statique et règles de qualité Next.js |
| `prettier` / `prettier-plugin-tailwindcss` | Formatage automatique du code et tri des classes Tailwind |
| `@playwright/test` | Tests End-to-End multi-navigateurs et multi-appareils |

## 3. Politique de Gestion des Dépendances
- Aucune bibliothèque concurrente redondante n'est installée.
- Vérification régulière des vulnérabilités via `npm audit`.
- Les dépendances futures (ex: `@supabase/supabase-js`) ne seront ajoutées qu'au moment de la phase concernée après validation.
