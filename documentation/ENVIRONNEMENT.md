# Configuration de l'Environnement — JIGIYA COULIBALY GROUP

## 1. Environnement Matériel et Système (Audité)
- **Système d'exploitation** : Microsoft Windows 11 Professionnel (64 bits, Build 10.0.26200)
- **Mémoire RAM** : ~16 Go
- **Node.js** : `v24.14.0` (LTS)
- **npm / npx** : `11.9.0`
- **Git** : `2.44.0.windows.1`
- **VS Code** : `1.148.0` (x64)
- **Python** : `3.12.4`

## 2. Variables d'Environnement
Consulter `.env.example` à la racine du projet pour la liste exhaustive des variables attendues :
- `NEXT_PUBLIC_APP_NAME` : Nom affiché de l'application.
- `NEXT_PUBLIC_SITE_URL` : URL canonique du site (`http://localhost:3000` en local).
- `NEXT_PUBLIC_DEFAULT_LOCALE` : Langue par défaut (`fr`).

## 3. Conventions de Code
- Encodage : `UTF-8`, fins de ligne `LF` (géré par `.editorconfig`).
- Indentation : 2 espaces.
- Formatage automatique à la sauvegarde via **Prettier** et correction **ESLint**.
- Commits Git structurés sur branches dédiées avant fusion sur `main`.
