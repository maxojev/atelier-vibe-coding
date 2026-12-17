# Carnet de tontine

Application web qui sert de carnet à la trésorière d'une tontine tournante, au Bénin ou au Togo. Démonstration de la formation : chaque version ajoute une fonction à la précédente.

## L'angle, à respecter dans chaque demande
- L'appli **ne touche jamais l'argent** : elle ne collecte, ne conserve et ne transfère rien. Elle note seulement ce qui s'est passé (espèces ou Mobile Money, en dehors de l'appli).
- Groupe fermé de personnes qui se connaissent : **aucune fonction pour recruter** ou ouvrir la tontine au public. Au Bénin, la collecte d'épargne auprès du public et les tontines « en ligne » sont interdites sans agrément.
- Pas de prêts ni d'intérêts. Pas de classement public des retardataires : un rappel se fait en privé, poliment.
- La mention (`MENTION` dans `src/donnees.js`) reste visible sur l'accueil.

## Comment travailler
- Réponds en français, avec des mots simples. Explique en une ou deux phrases ce que tu as changé et comment le tester.
- Une fonction à la fois ; propose de découper une demande trop grosse.
- Après chaque fonction, propose 3 à 5 scénarios de test dans `TESTS.md` (« je fais → je vois »), dont au moins un cas limite.
- N'ajoute pas de bibliothèque sans demander. Rien ne doit être chargé depuis Internet : l'appli marche hors ligne.

## L'application
- React + Vite + Tailwind CSS, en JavaScript. Pensée pour un téléphone Android d'entrée de gamme ; mise en page élargie à partir de `md:`.
- Montants en FCFA avec `formatFCFA` (`src/argent.js`), dates avec `src/dates.js`.
- **Direction visuelle : le carnet de la trésorière.** Papier ligné, marge rouge, encre bleue, tampon rouge. Tout est dans `src/index.css` : couleurs dans `@theme`, éléments dans `@layer components` (`page-carnet` et `ligne-carnet` pour les listes, `feuille` pour les formulaires, `bouton-encre`, `bouton-trait`, `champ`, `tampon`, `chiffre`). Utilise ces classes. Pas de dégradés, pas d'emojis, pas d'ombres colorées.

## Les fichiers
- Données d'exemple et `MENTION` : `src/donnees.js`. Sauvegarde sur le téléphone : `src/stockage.js` (`lireTontine`, `ecrireTontine`, `reinitialiser`).
- Membres et règles : `src/membres.js` ; téléphones avec indicatif pays : `src/telephone.js` et `src/composants/ChampTelephone.jsx`.
- Calcul des tours et de la caisse (issu du POC, testé) : `src/calcul.js`. Toute modification passe par `enregistrer` dans `App.jsx`, qui appelle `synchroniser`. Changer une règle de calcul = changer d'abord ses tests.
- Règles : un membre qui a déjà reçu la caisse ne peut pas être retiré, ni le bénéficiaire du tour en cours une fois des cotisations notées (`peutRetirer`) ; pas de nouveau membre après la première remise (`peutAjouter`) ; un tour remis ne change plus de bénéficiaire.
- Messages WhatsApp : `src/messages.js`, liens dans `src/whatsapp.js`. Un rappel est toujours privé (`lienWhatsApp` vers le membre) ; le point partagé au groupe (`lienPartage`) ne nomme personne : nommer ceux qui ont payé laisserait deviner les autres.
- Le passé ne bouge jamais : chaque cotisation garde son montant, chaque remise son `montantRemis`. Un membre qui part est marqué `parti` (`membresActifs`), jamais supprimé. Changer la cotisation n'est permis qu'au début d'un tour, et le rythme ou le départ qu'avant la première remise (`verifierChangementRegles`).
- Copie de sécurité (`src/composants/Sauvegarde.jsx`), carnet vide et nouveau cycle dans Réglages ; données abîmées mises de côté (`estUneTontine`) ; écran de secours (`src/composants/EcranDeSecours.jsx`) ; navigation par l'adresse (`src/navigation.js`).
- Accessibilité : zones de 44 px (`petit-bouton`, `min-h-11`), bords en `encre/60`, champs en 16 px, `aria-label` explicites sur les boutons répétés, `role="alert"` / `role="status"`.
