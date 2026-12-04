# Règles de Sécurité — JIGIYA COULIBALY GROUP

## 1. Protection des Secrets et Variables d'Environnement
- Tous les secrets sont stockés dans `.env.local` (jamais suivi par Git).
- Le fichier `.env.example` ne contient que des clés factices ou vides à titre de modèle.
- Le préfixe `NEXT_PUBLIC_` est strictement réservé aux variables non sensibles destinées au navigateur.
- Aucune clé privée (`SUPABASE_SERVICE_ROLE_KEY`, `RESEND_API_KEY`, `TURNSTILE_SECRET_KEY`) ne doit être exposée côté client.

## 2. Sécurité Applicative & Réseau
- **HTTPS obligatoire** en production avec redirection automatique et en-tête `Strict-Transport-Security` (HSTS).
- **En-têtes HTTP de sécurité** configurés dans `next.config.ts` :
  - `X-Frame-Options: DENY` (protection contre le clickjacking)
  - `X-Content-Type-Options: nosniff`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy` restrictive (caméra, micro, géolocalisation désactivés par défaut)
- **Validation des entrées** : Toute donnée soumise via formulaire est validée côté client et côté serveur avec **Zod**.
- **Protection anti-spam** : Intégration prévue de **Cloudflare Turnstile** (ou équivalent) et limitation de débit (rate limiting) sur les endpoints de contact.

## 3. Gestion des Erreurs et Dépendances
- Ne jamais afficher de stack traces techniques ou de messages d'erreur internes à l'utilisateur final en production.
- Auditer les dépendances avant chaque mise en production (`npm audit --production`).
