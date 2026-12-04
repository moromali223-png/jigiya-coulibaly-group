# Guide d'Utilisation de l'Administration — JIGIYA COULIBALY GROUP

## 1. Accès à l'espace d'administration
- URL de connexion : `/admin/login` (ou via le lien **Administration** en pied de page).
- L'interface d'administration est bilingue (**FR / EN**) grâce au bouton de langue en haut à droite.
- Le premier compte **Administrateur principal (`super_admin`)** est créé à partir de `SEED_ADMIN_EMAIL` et `SEED_ADMIN_PASSWORD` lors du premier démarrage. Ces variables doivent être configurées avec des valeurs uniques et secrètes. Les autres comptes peuvent ensuite être créés depuis l'interface d'administration.

## 2. Modules disponibles

### Tableau de bord
Affiche en temps réel le nombre total de demandes reçues, les demandes en attente, les demandes traitées, le nombre de services publiés, le nombre d'activités actives et la liste des demandes récentes.

### Demandes clients
- Filtrer les demandes par domaine d'activité ou par statut (`Nouvelle demande`, `En cours d'analyse`, `Recherche de fournisseurs`, `Proposition envoyée`, `En cours de réalisation`, `Terminée`, `Annulée`).
- Consulter les coordonnées complètes du demandeur et le besoin détaillé.
- Ajouter des notes internes et contacter directement le demandeur par e-mail, téléphone ou WhatsApp.

### Activités
- Créer, modifier, activer/désactiver et réordonner les domaines d'activité (FR et EN).
- Téléverser une illustration personnalisée (PNG, JPG, WEBP, SVG jusqu'à 3 Mo).

### Services
- Ajouter, modifier, publier/dépublier, archiver ou supprimer des services concrets.
- Rattacher chaque service à l'une des 8 catégories officielles, à un domaine d'activité et à son mode d'intervention (`Fourniture directe`, `Prestation directe`, `Avec partenaires`).

### Produits & Fournitures
- Gérer les catégories de produits présentées sur la page **Nos activités** (vitrine non marchande, sans panier ni paiement en ligne).

### Contenus & Coordonnées
- Mettre à jour le logo officiel, les couleurs principale et d'accent, les textes d'accueil, les coordonnées officielles (téléphone, WhatsApp, e-mail, adresse, coordonnées GPS, lien Google Maps, horaires) et les mentions légales sans modifier le code source.

### Administrateurs & Journal
- Créer des comptes administrateurs supplémentaires avec rôles (`super_admin`, `admin`, `editor`) et permissions granulaires.
- Activer ou désactiver un compte.
- Consulter l'historique des connexions et des actions importantes (journal d'audit).
