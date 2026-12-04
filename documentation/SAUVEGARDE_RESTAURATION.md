# Procédure de Sauvegarde et de Restauration — JIGIYA COULIBALY GROUP

## 1. Données à sauvegarder
L'ensemble des données dynamiques de la plateforme est stocké dans deux emplacements :
1. **Base de données SQLite** : `data/jcg.db` (ainsi que `data/jcg.db-wal` et `data/jcg.db-shm` si le serveur est en cours d'exécution).
2. **Médias téléversés depuis l'administration** : `public/uploads/`.

## 2. Sauvegarde manuelle ou planifiée
1. Arrêter temporairement l'application ou effectuer une copie cohérente (ex. avec `sqlite3 data/jcg.db ".backup 'backups/jcg-YYYYMMDD.db'"`).
2. Copier le dossier `public/uploads/` vers `backups/uploads-YYYYMMDD/`.
3. Conserver les archives dans un stockage externe sécurisé (chiffrement recommandé).

## 3. Restauration
1. Arrêter le serveur Node.js / Next.js.
2. Remplacer `data/jcg.db` par le fichier de sauvegarde souhaité (et supprimer les anciens fichiers `.db-wal` / `.db-shm`).
3. Restaurer le contenu de `public/uploads/`.
4. Redémarrer l'application (`npm run start`).
