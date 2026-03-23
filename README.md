
# SBT QR Code Checker

Application Next.js (frontend + backend) pour vérifier et brûler des SBT (Soulbound Tokens) via QR codes dynamiques.

## Fonctionnalités
- Scan de QR code via la caméra (compatible iPhone/mobile)
- Vérification cryptographique du SBT côté backend (clé secrète en variable d’environnement)
- Statut SBT (valide/brûlé)
- Bouton pour brûler le SBT si valide
- UI responsive mobile-first

## Sécurité
- La clé secrète n’est jamais exposée côté frontend
- Vérification et burn uniquement côté backend

## Démarrage local
1. Copier `.env.local.example` en `.env.local` et définir `SBT_SECRET_KEY`
2. Installer les dépendances :
	```bash
	npm install
	```
3. Lancer le serveur :
	```bash
	npm run dev
	```

## Déploiement Vercel
- Ajouter la variable d’environnement `SBT_SECRET_KEY` dans les paramètres Vercel
- Déployer normalement (compatible Vercel)

## QR code attendu
Le QR code doit contenir un JSON :
```json
{
  "id": "sbt_unique_id",
  "hmac": "hmac_sha256_du_id_avec_cle_secrete"
}
```

## Librairies principales
- Next.js (App Router, API routes)
- Tailwind CSS
- @yudiel/react-qr-scanner (scan QR compatible React 19)

## Remarques
- La base SBT est en mémoire (à remplacer par une vraie base pour la prod)
- La clé secrète doit être forte et confidentielle
