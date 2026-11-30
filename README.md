# MBSP SARL — mbsp-sarl.com

Projet Next.js indépendant extrait de la démo MBSP. Aucun autre site n’est inclus.

## Développement

```sh
npm ci
npm run dev -- --port 3008
```

Le site est servi à la racine `/`. L’ancienne route `/mbsp` redirige vers `/`. Les médias restent sous `/mbsp/`.

## Docker / Dokploy

```sh
docker build -t mbsp-sarl .
docker run -d --name mbsp-sarl --restart unless-stopped -p 3000:3000 mbsp-sarl
```

- Dépôt : `mbokodev/mbsp`, branche `main`.
- Type de build : Dockerfile, chemin `Dockerfile`, contexte `.`.
- Domaine : `mbsp-sarl.com`, chemin `/`, port du conteneur `3000`, HTTPS Let's Encrypt.
- Les enregistrements DNS doivent pointer vers le serveur Dokploy avant la génération du certificat.
- Ajouter ensuite le webhook de déploiement GitHub pour les pushes sur `main`.

## État du contenu

Le design et les mentions de démonstration sont conservés. L’indexation reste désactivée jusqu’à validation de la mise en ligne officielle.
Le formulaire prépare un courriel via `mailto:` : le visiteur vérifie et envoie la demande depuis sa messagerie. Aucun envoi automatique côté serveur.
Les polices sont hébergées localement. Les visuels illustratifs existants sont inclus.

## Compatibilité Nixpacks

Le Dockerfile Node.js 22 est le mode de déploiement recommandé. Si Nixpacks reste sélectionné dans Dokploy, le fichier `nixpacks.toml` impose Node.js 22, copie les médias dans le serveur standalone et lance celui-ci sur `0.0.0.0:3000`. Retirer toute surcharge Dokploy qui impose Node.js 18 ou remplace les commandes de build/démarrage.
