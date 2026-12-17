# Rendez-vous coiffeur

Application web de prise de rendez-vous pour un salon de coiffure, au Bénin ou au Togo. Projet d'atelier : les personnes qui la construisent débutent, et la plupart ne lisent pas le code.

## Comment travailler
- Réponds en français, avec des mots simples. Explique en une ou deux phrases ce que tu as changé et comment le tester.
- Une fonction à la fois. Si une demande est trop grosse, propose de la découper avant de coder.
- Ne supprime pas une fonction existante sans le dire.
- N'ajoute pas de nouvelle bibliothèque sans demander. Rien ne doit être chargé depuis Internet (polices, images, scripts) : l'appli doit marcher hors ligne.

## L'application
- React + Vite + Tailwind CSS, en JavaScript. Lancement : `npm run coiffeur` depuis la racine du dépôt.
- Pensée d'abord pour le téléphone (largeur maximale `max-w-md`).
- Montants en FCFA avec `formatFCFA` (`src/argent.js`), durées avec `formatDuree` (`src/temps.js`).
- Données d'exemple dans `src/donnees.js`. Données saisies gardées dans le navigateur avec `lire` / `ecrire` (`src/stockage.js`) et la clé `CLE_STOCKAGE`.
- Rendez-vous : jours et créneaux dans `src/creneaux.js`, création et vérification dans `src/rendezvous.js`, page `src/pages/RendezVous.jsx`. Lecture et écriture avec `lireRendezVous` / `ecrireRendezVous` (`src/stockage.js`).
- Agenda du salon : `src/pages/Agenda.jsx`. Statuts : `en attente`, `confirmé`, `annulé`. Le salon a un seul poste : deux rendez-vous ne peuvent pas se chevaucher (`creneauxLibres`).
- « Mes prochains rendez-vous » : le téléphone du client est retenu sur l'appareil (`lireMonTelephone`), composant `src/composants/MesRendezVous.jsx`. Résumé du jour dans l'agenda (`resumeDuJour`), bouton pour remettre les exemples (`reinitialiser`).
- Dans ce MVP, l'agenda n'est pas protégé : n'importe qui peut l'ouvrir. À traiter avant une vraie mise en service.
- Le squelette est volontairement brut (noir et blanc, comme une maquette). Le groupe lui donne une identité visuelle qui correspond à son angle : couleurs et police dans `src/index.css` (`@theme`). Ne choisis pas un style à sa place : demande-lui sa cible et l'ambiance voulue. Pas de dégradés violets ni d'emojis décoratifs.
- Le paiement est simulé : aucun vrai paiement mobile dans cette version. Acompte et simulation dans `src/paiement.js`, écran dans `src/composants/Paiement.jsx`. Ne branche jamais un vrai paiement sans que le groupe le demande explicitement : c'est la version 2.
- WhatsApp : liens `wa.me` avec message déjà écrit (`src/whatsapp.js`, `src/messages.js`). Indicatif par défaut 229 (Bénin), 228 pour le Togo.
