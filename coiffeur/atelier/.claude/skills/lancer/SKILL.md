---
name: lancer
description: Lancer l'application Coiffeur pour la voir dans le panneau Navigateur et sur le téléphone. À utiliser quand le groupe veut voir, ouvrir, démarrer ou relancer l'appli.
---

Lance l'application du groupe et montre-la. Réponds en français, avec des mots simples.

1. Démarre la prévisualisation avec la configuration `coiffeur` de `.claude/launch.json` (elle lance `npm run dev` dans ce dossier) et ouvre l'appli dans le panneau Navigateur. Si elle tourne déjà, dis-le simplement.
2. Dans les messages du serveur, repère la ligne `Network:` et donne cette adresse au groupe : c'est celle à ouvrir dans le navigateur du téléphone, connecté au **même Wi-Fi** que l'ordinateur (ou au partage de connexion d'un téléphone).
3. Si le serveur ne démarre pas, explique l'erreur en une phrase et propose une solution (le plus souvent : `npm install` n'a pas été fait à la racine du dépôt, ou le port est déjà pris).
