# Guide d'Installation — JIGIYA COULIBALY GROUP

## 1. Prérequis Système
- **OS** : Windows 10/11 (64 bits) ou macOS / Linux
- **Node.js** : Version LTS (`v24.x` installée, compatible `>= 20.x`)
- **npm** : Version `10.x` ou supérieure (`11.9.0` installée)
- **Git** : Version `2.40+` (`2.44.0` installée)
- **Éditeur** : Visual Studio Code (`1.148.0` installé)

## 2. Installation des Extensions VS Code Recommandées
Le fichier `.vscode/extensions.json` référence les extensions indispensables :
- ESLint (`dbaeumer.vscode-eslint`)
- Prettier (`esbenp.prettier-vscode`)
- Tailwind CSS IntelliSense (`bradlc.vscode-tailwindcss`)
- Error Lens (`usernamehw.errorlens`)
- GitLens (`eamodio.gitlens`)
- ES7+ React/Redux/React-Native snippets (`dsznajder.es7-react-js-snippets`)
- Auto Rename Tag (`formulahendry.auto-rename-tag`)
- Path Intellisense (`christian-kohler.path-intellisense`)
- DotENV (`mikestead.dotenv`)
- EditorConfig (`editorconfig.editorconfig`)
- Thunder Client (`rangav.vscode-thunder-client`)

## 3. Initialisation Locale du Projet
```bash
# 1. Se placer dans le dossier du projet
cd jigiya-coulibaly-group

# 2. Installer les dépendances (si cloné depuis GitHub)
npm install

# 3. Copier le fichier d'environnement
cp .env.example .env.local

# 4. Lancer le serveur de développement
npm run dev
```

L'application sera accessible sur `http://localhost:3000`.
