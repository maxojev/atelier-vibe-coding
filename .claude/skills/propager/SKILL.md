---
name: propager
description: Propager la modification d'une étape du Coiffeur vers les étapes suivantes, en gardant la logique propre à chacune.
argument-hint: numéro de l'étape modifiée (0 à 4)
---

Tu aides le formateur à reporter une modification de l'étape $ARGUMENTS du Coiffeur dans les étapes suivantes. Réponds en français, simplement. Lis d'abord `GUIDE-FORMATEUR.md` (sections 2 à 4).

1. Lance `npm run propager -- $ARGUMENTS` depuis la racine du dépôt et montre le résumé.
   - « Aucune modification… rien à propager » : arrête-toi et explique qu'il faut d'abord modifier l'étape $ARGUMENTS (dépôt propre au départ, modification non commitée).
2. Pour chaque fichier en `conflit`, ouvre-le et résous chaque bloc `<<<<<<< étape suivante` / `||||||| avant` / `======= ` / `>>>>>>> après` :
   - garde **la modification faite dans l'étape $ARGUMENTS** (bloc « après ») ;
   - garde **tout ce que l'étape suivante a de propre** (bloc « étape suivante ») : ses imports, composants, statuts, onglets, fonctions métier ;
   - ne change jamais le nom dans `package.json`, la clé `CLE_STOCKAGE`, les statuts propres à l'étape, ni `TESTS.md` et `CLAUDE.md` ;
   - si les deux intentions sont incompatibles, ne devine pas : explique le choix au formateur et demande-lui.
   Vérifie qu'il ne reste aucune ligne `<<<<<<<`, `=======` ou `>>>>>>>`.
3. Pour les fichiers `à supprimer ?`, demande au formateur avant de supprimer quoi que ce soit.
4. Lance `npm test` et, pour chaque étape touchée, `npm run build -w coiffeur-etape-N`. Corrige ce qui casse.
5. Résume : fichiers fusionnés, conflits résolus (avec ce que tu as gardé de chaque côté), résultat des tests. Rappelle de lancer chaque étape (`npm run etape -- N`) et de dérouler sa fiche `TESTS.md`. Ne fais pas de commit sans que le formateur le demande.
