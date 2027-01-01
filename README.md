# LIMA-4

## 👉 [Ouvrir la photothèque](https://mat-est.github.io/lima-4/)

**https://mat-est.github.io/lima-4/**

Photothèque protégée par un mot de passe commun : on ouvre le lien, on scanne le code-barres du CD, on entre le mot de passe, on dépose ses photos.

- `index.html` : le site (hébergé par GitHub Pages)
- `barres.js` : le code-barres animé de l'accueil
- `scanner.js` et `lecteur.js` : la caméra et la lecture du code-barres du CD
- `galerie.css` et `themes.js` : la galerie et ses thèmes (Californication, Thriller, Linkin Park, Harry Potter, Toy Story)
- `eau.svg` et `ciel.svg` : les reflets et les nuages des décors
- `config.js` : adresse et clé publique du projet Supabase
- `setup.sql` : création du stockage privé et des règles d'accès

## Mise en service

1. Créer un projet gratuit sur https://supabase.com
2. SQL Editor : exécuter `setup.sql`
3. Authentication > Users > Add user : e-mail `galerie@example.com`, avec le mot de passe de la galerie (long et difficile à deviner), et cocher « Auto Confirm User »
4. Authentication : désactiver les nouvelles inscriptions
5. Copier l'URL du projet et la clé **publishable** (jamais la clé secret) dans `config.js`
6. GitHub > Settings > Pages : publier la branche `main`, dossier racine

Pour changer le mot de passe ou supprimer une photo, passer par le tableau de bord Supabase.
