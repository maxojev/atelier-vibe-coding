# Atelier vibe coding : de l'idée au MVP

Le dépôt de la formation. Il contient les applications sur lesquelles on travaille pendant la journée.

- **Rendez-vous coiffeur** (`coiffeur/`) : le projet que chaque groupe construit avec Claude Code.
- **Tontine** (`tontine/`) : l'exemple présenté par le formateur, de l'idée au MVP (voir [tontine/README.md](tontine/README.md)).

Pour installer, suivez [INSTALLATION.md](INSTALLATION.md). Formateurs : voir [GUIDE-FORMATEUR.md](GUIDE-FORMATEUR.md).

## Dans l'application Claude

Ouvrez le dossier `coiffeur/atelier` dans l'onglet **Code**, puis tapez :

| Raccourci | Ce que fait Claude |
| --- | --- |
| `/lancer` | Démarre l'application et l'affiche dans le panneau Navigateur, avec l'adresse pour le téléphone |
| `/tester` | Lance les tests puis vous fait dérouler la fiche `TESTS.md` |
| `/secours 2` | Remet le projet à l'étape 2 (ou 0, 1, 3, 4) ; votre travail est sauvegardé |

## Les commandes (plan B, au terminal)

À taper dans un terminal ouvert dans le dossier du dépôt.

| Commande | Ce qu'elle fait |
| --- | --- |
| `npm install` | Installe tout. Une seule fois, avant la formation, avec une bonne connexion. |
| `npm run coiffeur` | Lance l'application Coiffeur. Elle s'ouvre sur l'ordinateur et sur un téléphone connecté au même Wi-Fi. |
| `npm run secours -- 2` | Remet le projet Coiffeur à l'étape 2 (ou 0, 1, 3…). Votre travail en cours est sauvegardé dans `coiffeur/sauvegardes/`. |

Dans ce MVP, tout se passe sur un seul téléphone : on réserve dans l'onglet Rendez-vous, puis on joue le salon dans l'onglet Agenda.

## Tester

L'IA écrit le code, vous vérifiez. Chaque étape a sa fiche `TESTS.md` : des scénarios à dérouler sur le téléphone (« je fais → je vois »), à cocher un par un. Dans `coiffeur/atelier/`, la fiche est un modèle à compléter après chaque fonction ajoutée.

Les profils techniques peuvent aussi lancer les tests automatiques de la logique (créneaux, acompte, téléphones) avec `npm test`.

## Où travailler

- Pendant l'atelier, on modifie **uniquement** le dossier `coiffeur/atelier/`. C'est ce dossier qu'on ouvre dans l'onglet **Code** de l'application Claude.
- `coiffeur/etapes/` contient les étapes de secours. On ne les modifie pas.

| Étape | Ce que l'application sait faire |
| --- | --- |
| 0 · squelette | Accueil du salon, services et prix. La page Rendez-vous est à construire. |
| 1 · réservation | Réservation en 3 écrans : service, créneau, coordonnées. Le premier créneau libre est proposé ; les heures prises et les jours fermés sont visibles. |
| 2 · agenda | Le salon voit ses rendez-vous jour par jour, les confirme ou les annule. |
| 3 · paiement | Le salon valide la demande, puis la cliente paie l'acompte par MTN MoMo ou Moov Money (simulé) dans « Mes prochains rendez-vous ». Messages WhatsApp réels, numéro du salon réglable dans l'Agenda. |
| 4 · final | La cliente peut annuler. Le salon a un résumé du jour et peut remettre les données d'exemple. |
