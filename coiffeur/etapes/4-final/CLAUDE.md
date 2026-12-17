# Rendez-vous coiffeur

Application web de prise de rendez-vous pour un salon de coiffure, au Bénin ou au Togo. Projet d'atelier : les personnes qui la construisent débutent, et la plupart ne lisent pas le code.

## Comment travailler
- Réponds en français, avec des mots simples. Explique en une ou deux phrases ce que tu as changé et comment le tester.
- Une fonction à la fois. Si une demande est trop grosse, propose de la découper avant de coder.
- Après chaque fonction ajoutée, propose 3 à 5 scénarios de test dans `TESTS.md` (« je fais → je vois »), dont au moins un cas limite. Le groupe les déroule sur le téléphone.
- Ne supprime pas une fonction existante sans le dire.
- N'ajoute pas de nouvelle bibliothèque sans demander. Rien ne doit être chargé depuis Internet (polices, images, scripts) : l'appli doit marcher hors ligne.

## L'application
- React + Vite + Tailwind CSS, en JavaScript. Lancement : `npm run coiffeur` depuis la racine du dépôt.
- Pensée d'abord pour le téléphone (onglets en bas), avec une mise en page pour ordinateur à partir de la largeur `md:` (en-tête en haut, colonnes). Vérifie toujours les deux tailles. Espacements par multiples de 8 px, zones à toucher d'au moins 44 px.
- Montants en FCFA avec `formatFCFA` (`src/argent.js`), durées avec `formatDuree` (`src/temps.js`).
- Téléphones : toujours avec indicatif pays (`+229 01 97 12 34 56`). Liste des pays et vérification du nombre de chiffres dans `src/telephone.js`, saisie avec le composant `src/composants/ChampTelephone.jsx`.
- Données d'exemple dans `src/donnees.js`. Données saisies gardées dans le navigateur avec `lire` / `ecrire` (`src/stockage.js`) et la clé `CLE_STOCKAGE`.
- Rendez-vous en 3 écrans (service, créneau, coordonnées). Disponibilités : `etatDuJour` et `premierCreneauLibre` (`src/creneaux.js`), jours de fermeture et rendez-vous déjà pris simulés dans `src/donnees.js` (`exemplesFermetures`, `exemplesRendezVous`), affichage dans `src/composants/ChoixCreneau.jsx`. Jours et créneaux dans `src/creneaux.js`, création et vérification dans `src/rendezvous.js`, page `src/pages/RendezVous.jsx`. Lecture et écriture avec `lireRendezVous` / `ecrireRendezVous` (`src/stockage.js`).
- Agenda du salon : `src/pages/Agenda.jsx`. Règle de réservation : la cliente demande (`en attente`), le salon valide (`validé`, acompte à payer), la cliente paie l'acompte (`réservé`). Le salon peut refuser (`annulé`). Libellés avec `libelleStatut`. Le salon a un seul poste : deux rendez-vous ne peuvent pas se chevaucher (`creneauxLibres`).
- « Mes prochains rendez-vous » : le téléphone du client est retenu sur l'appareil (`lireMonTelephone`), composant `src/composants/MesRendezVous.jsx`. Résumé du jour dans l'agenda (`resumeDuJour`), bouton pour remettre les exemples (`reinitialiser`).
- Dans ce MVP, les données restent sur l'appareil : la cliente et le salon utilisent le même téléphone (onglets Rendez-vous et Agenda). L'agenda n'est pas protégé. Un vrai salon aurait besoin d'un serveur et d'une connexion du salon : c'est la version 2.
- Le style est volontairement sobre et sans couleur. Le groupe lui donne une identité visuelle qui correspond à son angle. Tout le style est dans `src/index.css` : couleurs et police dans `@theme`, formes des éléments (`carte`, `bouton`, `bouton-principal`, `champ`, `choix`, `statut`) dans `@layer components`. Utilise ces classes plutôt que de répéter des styles dans les pages. Ne choisis pas un style à sa place : demande-lui sa cible et l'ambiance voulue. Pas de dégradés violets ni d'emojis décoratifs.
- Le paiement est simulé : aucun vrai paiement mobile dans cette version. Acompte et simulation dans `src/paiement.js`, écran dans `src/composants/Paiement.jsx`. Ne branche jamais un vrai paiement sans que le groupe le demande explicitement : c'est la version 2.
- WhatsApp : liens `wa.me` avec message déjà écrit (`src/whatsapp.js`, `src/messages.js`). Les messages sont réels : ils partent du WhatsApp du téléphone qui tient l'appli. Numéro du salon réglable dans l'Agenda (`lireNumeroSalon`, `src/composants/ReglageWhatsApp.jsx`). Indicatif par défaut 229 (Bénin), 228 pour le Togo. Pas d'envoi automatique : il faudrait l'API WhatsApp Business et un serveur (version 2).

## Robustesse et accessibilité (à garder)
- Navigation par l'adresse avec `useEcran` (`src/navigation.js`) : le bouton « retour » du téléphone revient à l'écran précédent ; à chaque écran, retour en haut et focus sur le `h1`.
- `src/composants/EcranDeSecours.jsx` affiche une issue au lieu d'un écran blanc en cas d'erreur.
- Accessibilité : tout ce qui se touche fait au moins 44 px (`min-h-11`) ; bords des éléments en `border-bord` ; champs en 16 px ; un choix impossible utilise la classe `indisponible` (jamais de transparence) ; erreurs avec `role="alert"`, confirmations avec `role="status"` ; boutons de choix avec `aria-pressed`.
- Avant d'écrire des données qui ont pu changer entre-temps (après une attente, un autre onglet), relire le stockage.
