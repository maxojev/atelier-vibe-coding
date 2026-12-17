---
name: demo
description: Lancer une étape du Coiffeur (0 à 4) pour la démonstration du formateur, dans le panneau Navigateur et sur téléphone.
argument-hint: numéro de l'étape (0 à 4)
---

Le formateur veut présenter l'étape $ARGUMENTS du Coiffeur. Réponds en français.

1. Arrête les autres prévisualisations du Coiffeur qui tournent.
2. Démarre la configuration `etape-$ARGUMENTS` de `.claude/launch.json` et ouvre-la dans le panneau Navigateur. Donne l'adresse `Network:` pour les téléphones.
3. Rappelle en 3 lignes ce que l'étape $ARGUMENTS ajoute par rapport à la précédente (voir le tableau de `GUIDE-FORMATEUR.md`, section 2) et le scénario phare de sa fiche `coiffeur/etapes/…/TESTS.md` à montrer.
4. Pour repartir des données d'exemple : fenêtre de navigation privée, ou bouton « Remettre les données d'exemple » de l'Agenda à l'étape 4.
