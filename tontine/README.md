# La Tontine : démonstration du formateur

Le carnet de la trésorière d'une tontine tournante, construit de l'idée au MVP. C'est l'exemple déroulé devant la salle ; les groupes, eux, construisent le Coiffeur.

> Le carnet sert uniquement à tenir les comptes d'une tontine entre personnes qui se connaissent. Il ne collecte, ne conserve et ne transfère aucun argent. Voir `docs/03-existant.md` pour le cadre légal au Bénin.

## Lancer la démonstration
- `npm run demo` (ou `/demo tontine` dans l'application Claude, à la racine du dépôt) : menu des versions sur http://localhost:5180, sans Internet.
- `npm run poc` : le calcul seul, dans le terminal.

## Le déroulé
1. **La fin d'abord** : la v5, sur le téléphone projeté.
2. **La réflexion** : `docs/01-idee.md` → `05-outil.md` (idée, besoin, existant et loi, angle, choix de l'outil).
3. **Le POC** : `poc/` et son `CARNET.md`.
4. **Les versions**, chacune avec son `CARNET.md` (les demandes données à Claude, ce qui a coincé, l'astuce) et sa fiche `TESTS.md` :

| Version | Ce qu'elle ajoute |
| --- | --- |
| v0 · squelette | L'appli sans direction : l'allure « IA par défaut » |
| v1 · direction | Le carnet d'écolier de la trésorière, les consignes `CLAUDE.md` |
| v2 · membres | Membres et règles du groupe, gardés sur le téléphone |
| v3 · cotisations | Le calcul du POC branché : tampons « Payé », caisse du tour |
| v4 · tours | Remise de la caisse, ordre des bénéficiaires, bilan |
| v5 · transparence | Rappels WhatsApp privés, point du tour partagé au groupe |

Pour modifier une version et reporter la modification dans les suivantes, voir `GUIDE-FORMATEUR.md`.
