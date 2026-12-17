---
name: demo
description: Lancer la démonstration du formateur - « tontine » pour le menu des versions de la Tontine, ou un numéro (0 à 4) pour une étape du Coiffeur.
argument-hint: tontine, ou numéro de l'étape du Coiffeur (0 à 4)
---

Le formateur veut présenter : $ARGUMENTS. Réponds en français.

**Si c'est « tontine »** : arrête les autres prévisualisations, démarre la configuration `demo-tontine` de `.claude/launch.json` (elle lance `npm run demo`, qui construit les versions v0 à v5 puis les sert sur le port 5180, sans Internet) et ouvre le menu dans le panneau Navigateur. Donne l'adresse « Réseau » pour les téléphones. Rappelle le déroulé : la v5 d'abord, puis les documents de `tontine/docs`, le POC (`npm run poc`), et les versions v0 à v4 avec le `CARNET.md` de chacune. Arrête-toi là.

**Sinon**, c'est une étape du Coiffeur :

1. Arrête les autres prévisualisations du Coiffeur qui tournent.
2. Démarre la configuration `etape-$ARGUMENTS` de `.claude/launch.json` et ouvre-la dans le panneau Navigateur. Donne l'adresse `Network:` pour les téléphones.
3. Rappelle en 3 lignes ce que l'étape $ARGUMENTS ajoute par rapport à la précédente (voir le tableau de `GUIDE-FORMATEUR.md`, section 2) et le scénario phare de sa fiche `coiffeur/etapes/…/TESTS.md` à montrer.
4. Pour repartir des données d'exemple : fenêtre de navigation privée, ou bouton « Remettre les données d'exemple » de l'Agenda à l'étape 4.
