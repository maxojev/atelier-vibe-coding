---
name: tester
description: Tester l'application du groupe - tests automatiques puis fiche TESTS.md à dérouler sur le téléphone. À utiliser après chaque fonction ajoutée ou quand le groupe veut vérifier son appli.
---

Aide le groupe à vérifier son application. L'IA écrit le code, le groupe vérifie : c'est lui qui juge. Réponds en français, avec des mots simples.

1. Lance `node --test` dans ce dossier. Dis en une phrase si tout passe ; sinon, explique ce qui casse et propose une correction.
2. Ouvre `TESTS.md`. Si la dernière fonction ajoutée n'a pas encore ses scénarios, propose-en 3 à 5 au format « je fais → je vois », dont au moins un cas limite, et ajoute-les après accord.
3. Déroule les scénarios non cochés **un par un** : donne le scénario, demande au groupe de le faire sur le téléphone, attends sa réponse (« ok » ou ce qu'il voit). Quand c'est possible, vérifie aussi toi-même dans le panneau Navigateur.
4. Coche dans `TESTS.md` ce qui passe. Pour ce qui échoue, note ce que le groupe a vu, propose une correction, puis refais le scénario.
5. Termine par un bilan : scénarios réussis, à corriger, et la prochaine chose à tester.
