---
name: secours
description: Remettre le projet Coiffeur à une étape de secours (0 à 4) quand le groupe est bloqué ou en retard. Le travail en cours est sauvegardé.
argument-hint: numéro de l'étape (0 à 4)
---

Le groupe veut repartir de l'étape de secours $ARGUMENTS. Réponds en français, avec des mots simples.

1. Si aucun numéro n'est donné, présente les étapes et demande laquelle :
   0 squelette · 1 réservation · 2 agenda du salon · 3 validation, acompte et WhatsApp · 4 version finale.
2. Avant d'agir, rappelle que le dossier va être remplacé par l'étape $ARGUMENTS et que le travail actuel sera copié dans `coiffeur/sauvegardes/`. Attends l'accord du groupe.
3. Arrête la prévisualisation si elle tourne, puis lance depuis ce dossier : `node ../../scripts/secours.mjs $ARGUMENTS`.
4. Dis où le travail précédent a été sauvegardé, résume en deux phrases ce que sait faire l'étape $ARGUMENTS (voir `CLAUDE.md` et `TESTS.md` du dossier), puis relance la prévisualisation comme `/lancer`.
