# Procédure de Déploiement — JIGIYA COULIBALY GROUP

## 1. Comparatif des Solutions d'Hébergement
| Critère | Vercel (Recommandé pour Next.js) | Cloudflare Pages |
| :--- | :--- | :--- |
| Support Next.js App Router | Natif (100% des fonctionnalités SSR/ISR/Image) | Adaptateur `@cloudflare/next-on-pages` requis |
| Déploiement GitHub CI/CD | Automatique (Preview par PR + Production sur `main`) | Automatique |
| Certificat HTTPS / SSL | Automatique (Let's Encrypt) | Automatique (Cloudflare SSL) |
| Coût initial (Vitrine) | Plan Hobby gratuit / Pro si besoin commercial | Plan gratuit généreux |
| DNS & Protection DDoS | Vercel DNS ou couplage Cloudflare DNS | Natif Cloudflare (WAF, CDN, Turnstile) |

**Recommandation** :
- **Hébergement applicatif** : **Vercel** pour une compatibilité native et sans friction avec Next.js.
- **DNS, Protection & Anti-spam** : **Cloudflare** (DNS devant Vercel + Cloudflare Turnstile pour protéger les formulaires).

## 2. Workflow de Déploiement Continu (CI/CD)
1. **Développement** sur des branches dédiées (`feat/...`, `fix/...`).
2. **Pull Request** vers `main` → Déclenchement automatique des vérifications (`lint`, `typecheck`, `build`) et génération d'une URL de prévisualisation.
3. **Fusion sur `main`** → Déploiement automatique en production avec HTTPS activé.

## 3. Checklist Avant Mise en Ligne (Actions Utilisateur Requises)
- [ ] Créer / connecter le dépôt distant GitHub.
- [ ] Connecter le dépôt à Vercel (ou Cloudflare Pages).
- [ ] Configurer les variables d'environnement dans l'interface de l'hébergeur.
- [ ] Acheter ou pointer le nom de domaine personnalisé vers les serveurs DNS configurés.
- [ ] Vérifier la redirection HTTP → HTTPS et le certificat SSL.
