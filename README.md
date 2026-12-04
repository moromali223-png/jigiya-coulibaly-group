# JIGIYA COULIBALY GROUP — Site Institutionnel

Socle technique du site web officiel de **JIGIYA COULIBALY GROUP**, préparé avec **Next.js (App Router)**, **TypeScript**, **Tailwind CSS** et **shadcn/ui**.

## Prérequis
- Node.js `>= 20` (LTS recommandé, testé avec `v24.14.0`)
- npm `>= 10` (`11.9.0`)
- Git

## Démarrage Rapide

```bash
# 1. Installer les dépendances (si nécessaire)
npm install

# 2. Configurer les variables d'environnement locales
cp .env.example .env.local

# 3. Lancer le serveur de développement
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000) dans le navigateur.

## Scripts Disponibles

| Script | Description |
| :--- | :--- |
| `npm run dev` | Démarre le serveur de développement local |
| `npm run build` | Compile l'application pour la production |
| `npm run start` | Démarre le serveur de production après build |
| `npm run lint` | Exécute ESLint sur le projet |
| `npm run typecheck` | Vérifie le typage TypeScript (`tsc --noEmit`) |
| `npm run format:check` | Vérifie le formatage Prettier |
| `npm run test:e2e` | Exécute les tests End-to-End Playwright |

## Documentation Technique
Consulter le dossier [`documentation/`](./documentation/) :
- [`ARCHITECTURE.md`](./documentation/ARCHITECTURE.md)
- [`INSTALLATION.md`](./documentation/INSTALLATION.md)
- [`DEPENDANCES.md`](./documentation/DEPENDANCES.md)
- [`DEPLOIEMENT.md`](./documentation/DEPLOIEMENT.md)
- [`SECURITE.md`](./documentation/SECURITE.md)
- [`ROADMAP.md`](./documentation/ROADMAP.md)
- [`ENVIRONNEMENT.md`](./documentation/ENVIRONNEMENT.md)
