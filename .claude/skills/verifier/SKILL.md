---
name: verifier
description: Vérifier tout le dépôt avant une formation ou après une modification - tests, compilation de chaque étape, atelier revenu au squelette.
---

Vérifie que le dépôt est prêt. Réponds en français et termine par un bilan court.

1. `npm test` à la racine : tout doit passer (`fail 0`).
2. Pour chaque étape, `npm run build -w coiffeur-etape-N` (N de 0 à 4) puis `npm run build -w coiffeur-atelier`. Supprime ensuite les dossiers `dist` créés.
3. Vérifie que `coiffeur/atelier` correspond au squelette (seuls `package.json`, la clé `CLE_STOCKAGE` de `src/stockage.js` et le dossier `.claude` diffèrent de `coiffeur/etapes/0-squelette`). Sinon, propose `npm run secours -- 0` et demande avant de le lancer.
4. `git status` : signale ce qui n'est pas commité.
5. Bilan : ce qui est prêt, ce qui ne l'est pas, et rappelle la liste « Avant la formation » de `GUIDE-FORMATEUR.md` (tests sur téléphone et test WhatsApp réel restent à faire à la main).
