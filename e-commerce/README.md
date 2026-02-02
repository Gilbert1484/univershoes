# Simulateur de paiement — Ma Boutique de Baskets

Petit dépôt de démonstration pour une boutique statique avec un serveur de simulation de paiements (Orange Money / Wave) destiné au développement local.

## Contenu
- `index.html` — page catalogue (statique)
- `checkout.html` — page de validation du panier et initiation du paiement
- `server.js` — serveur Express minimal qui simule la création/verif. de paiements
- `img/` — images des produits

## Prérequis
- Node.js (16+ recommandé)
- Git (si vous voulez pousser sur GitHub)

## Installation et lancement local
1. Ouvrez PowerShell dans le dossier du projet (là où se trouve `package.json`).

```powershell
npm install
npm start
```

2. Ouvrez dans votre navigateur : `http://localhost:3000/checkout.html` (ou `index.html`).

Flux de test :
- Sur `checkout.html`, sélectionnez un prestataire, entrez un numéro et cliquez sur "Payer maintenant".
- Une fenêtre de simulation s'ouvrira (`mock-pay.html`) : cliquez sur "Confirmer" pour marquer le paiement comme `success` (ou "Décliner" pour `failed`).
- La page fera du polling et affichera le statut final.

## Préparer pour GitHub
1. Initialiser un dépôt Git (si nécessaire) :

```powershell
git init
git add .
git commit -m "Initial commit — simulateur de paiement"
git remote add origin https://github.com/USERNAME/REPO.git
git branch -M main
git push -u origin main
```

Remplacez `https://github.com/USERNAME/REPO.git` par l'URL de votre dépôt. Le champ `repository` de `package.json` contient aussi un placeholder à remplacer.

## Déploiement (suggestions)
- Ce projet contient un serveur Node simple ; GitHub Pages n'héberge pas d'API côté serveur. Pour déployer le serveur considérez des services comme Railway, Render, Heroku ou Vercel (serverless) : ils supportent Node.js et variables d'environnement.
- Assurez-vous que la variable `PORT` est prise en charge (le serveur utilise `process.env.PORT || 3000`).

## Sécurité et production
- Ceci est une simulation : pour une intégration réelle avec Orange Money / Wave, utilisez les SDK/API officiels, HTTPS, validation de webhooks, signatures et gestion sécurisée des clés.

## Fichiers importants
- `.gitignore` — exclusions pour Git
- `package.json` — scripts et dépendances

Si vous voulez, je peux :
- committer et pousser ce dépôt vers GitHub pour vous, ou
- créer un workflow GitHub Actions pour déployer automatiquement.

---
© 2026 Ma Boutique de Baskets
# Simulateur de paiement local (Orange Money / Wave)

Ce dépôt contient une petite démo pour valider un panier et simuler des paiements via Orange Money et Wave. Idéal pour le développement local avant d'intégrer les vraies API.

Fichiers ajoutés:
- `checkout.html` : page de paiement côté client (initie le paiement et vérifie le statut).
- `server.js` : serveur Express minimal qui simule la création / vérification / webhook des paiements.
- `package.json` : dépendances pour lancer le serveur.

Comment lancer (Windows PowerShell) :

1) Ouvrez PowerShell dans le dossier du projet (là où se trouve `package.json`).

2) Installez les dépendances :

```powershell
npm install
```

3) Démarrez le serveur :

```powershell
npm start
```

4) Ouvrez votre navigateur à l'URL :

```
http://localhost:3000/checkout.html
```

Flux de test :
- Sur la page `checkout.html`, sélectionnez Orange Money ou Wave, entrez un numéro puis cliquez sur "Payer maintenant".
- Une nouvelle fenêtre `mock-pay` s'ouvrira : cliquez sur "Confirmer" pour simuler un paiement réussi (ou "Décliner" pour échouer).
- La page de checkout fait du polling et affichera le statut final.

Notes pour intégration réelle :
- Orange Money et Wave fournissent des APIs (ou des intégrations par opérateur) nécessitant des identifiants, signatures et webhooks sécurisés. Remplacez les appels au serveur simulé par des appels à vos APIs partenaires.
- Assurez-vous d'utiliser HTTPS et d'implémenter la validation des webhooks côté serveur.
