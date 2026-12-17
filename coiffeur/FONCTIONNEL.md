# Rendez-vous coiffeur · documentation fonctionnelle

Ce que fait l'application à chaque étape, écran par écran. Les règles de gestion (RG-C…) et exigences communes (EC-…) renvoient au cahier des charges.

Commun à toutes les étapes : appli pensée pour le téléphone (onglets en bas), avec une mise en page pour ordinateur (onglets en haut) ; style sobre et sans couleur, à habiller par chaque groupe dans `src/index.css` ; données gardées dans le navigateur, sous une clé propre à l'étape (`coiffeur-etape-N`, ou `coiffeur-atelier`).

---

## Étape 0 · squelette

**But** : une base propre, que chaque groupe complète.

| Écran | Contenu |
| --- | --- |
| Accueil | Quartier et ville, nom du salon, horaires ; boutons « Prendre rendez-vous » et « Services et prix » ; lien pour appeler le salon ; carte « Les plus demandés » (3 services) |
| Services | Les 6 services avec durée et prix en FCFA ; bouton « Prendre rendez-vous » |
| Rendez-vous | « Cette page est à construire. » |

**Données** : `salon` et `services` (`src/donnees.js`), en lecture seule. Rien n'est enregistré.

---

## Étape 1 · réservation

**Ajoute** : la prise de rendez-vous en 3 écrans.

1. **Choisissez un service** : une carte par service (nom, durée, prix).
2. **Choisissez un créneau** :
   - carte « Premier créneau libre », qui le sélectionne en un appui ;
   - 6 vignettes de jours (jour, date, mois) avec leur état : « N libres », « Complet » ou « Fermé » ;
   - les heures du jour choisi, par demi-heure, rangées en Matin et Après-midi ; les heures prises sont barrées et inactives ;
   - motif affiché pour un jour fermé ; message si le jour est complet pour ce service ;
   - bouton « Continuer », actif seulement quand une heure est choisie.
3. **Vos coordonnées** : récapitulatif (service, jour, heure, durée, prix), nom, téléphone avec choix du pays ; bouton « Envoyer la demande ».

Écran final « Demande envoyée » avec le récapitulatif et « Prendre un autre rendez-vous ». Barre de progression « Étape N sur 3 » et bouton « Retour » aux étapes 2 et 3.

**Règles** : RG-C01 à RG-C06. Les disponibilités tiennent compte de 7 rendez-vous d'exemple et d'un jour de fermeture exceptionnelle simulés (`exemplesRendezVous`, `exemplesFermetures`).

**Données** : `{ rendezVous: [...] }`. Un rendez-vous enregistré : identifiant, service, durée, prix, date, heure, nom, téléphone, statut `en attente`.

**Messages d'erreur** : « Indiquez votre nom. » ; « Un numéro au Bénin compte 10 chiffres (ex. 01 97 12 34 56). » (selon le pays).

---

## Étape 2 · agenda du salon

**Ajoute** : l'onglet **Agenda**, côté salon.

| Élément | Comportement |
| --- | --- |
| Vignettes de jours | Les 6 prochains jours d'ouverture, avec le nombre de rendez-vous non annulés, ou « Fermé » |
| Liste du jour | Rendez-vous triés par heure : heure, service, statut, nom, téléphone (lien d'appel), prix ; motif si le jour est fermé |
| « Confirmer » / « Annuler » | Sur un rendez-vous en attente ; le statut passe à `confirmé` ou `annulé` (grisé) |

**Règles** : un rendez-vous annulé libère son créneau dans la réservation. Statuts de cette étape : `en attente`, `confirmé`, `annulé`.

---

## Étape 3 · validation, acompte et WhatsApp

**Change** : la règle de réservation (RG-C07) : le salon **valide**, puis la cliente **paie l'acompte**.

| Où | Ce qui change |
| --- | --- |
| Réservation, écran final | « Le salon va valider votre demande. Vous pourrez ensuite payer l'acompte… » ; bouton « Prévenir le salon sur WhatsApp » ; sur ordinateur, une note sur WhatsApp Web |
| Rendez-vous, en haut | **Mes prochains rendez-vous** : rendez-vous à venir de la cliente (reconnue par son téléphone), avec leur statut en clair |
| Mes prochains rendez-vous | Quand le statut est « Acompte à payer » : choix MTN MoMo ou Moov Money, numéro (prérempli), bouton « Payer N FCFA » → « Validez sur votre téléphone… » pendant 2 s → « Réservé », acompte et reste à payer affichés. Paiement simulé, indiqué à l'écran |
| Agenda | « Valider » / « Refuser » sur une demande ; « Demander l'acompte sur WhatsApp » sur un rendez-vous validé ; « Envoyer un rappel WhatsApp » sur un rendez-vous réservé ; acompte reçu affiché |
| Agenda, en bas | **Numéro WhatsApp du salon** : choix du pays, numéro, « Enregistrer » ; vérifié selon le pays |

**Règles** : RG-C07 à RG-C10. Statuts affichés : « En attente du salon », « Acompte à payer », « Réservé », « Annulé ».

**Données** : `{ rendezVous, monTelephone, numeroSalon }`. Paiement : opérateur, montant, référence `SIM-…`, date.

---

## Étape 4 · version finale

**Ajoute** :
- dans « Mes prochains rendez-vous », **« Annuler ce rendez-vous »** (après confirmation) : le créneau est libéré ;
- dans l'Agenda, le **résumé du jour** : nombre de rendez-vous, total attendu, acomptes reçus (hors annulés) ;
- en bas de l'Agenda, **« Remettre les données d'exemple »** (après confirmation), qui garde le numéro WhatsApp du salon ;
- le téléphone de la cliente est prérempli à l'écran « Vos coordonnées ».

**Règles** : RG-C11, RG-C12.

---

## Ajouts après la revue du 17 décembre (toutes les étapes concernées)

| Étape | Ajout |
| --- | --- |
| 0 et suivantes | Le bouton « retour » du téléphone revient à l'onglet précédent (adresse `#services`, `#rendez-vous`…) ; à chaque écran, retour en haut et titre annoncé ; écran de secours « Un problème est survenu » avec « Recharger » ; bords bien visibles, zones à toucher de 44 px, champs en 16 px, focus visible ; icône et manifeste pour « Ajouter à l'écran d'accueil » |
| 1 et suivantes | Chaque étape de la réservation a son adresse (`#rendez-vous/2`) : « retour » revient à l'étape précédente ; le créneau est revérifié à l'envoi (« Ce créneau n'est plus libre… ») ; jours et heures annoncés aux lecteurs d'écran (« samedi 19 décembre, fermé », « 10h00, déjà pris ») ; page restée ouverte après minuit sans plantage |
| 2 et suivantes | Rendez-vous annulés lisibles (fond gris, sans transparence) |
| 3 et suivantes | Le message au salon dit « J'ai demandé un rendez-vous » ; le choix de l'opérateur est bloqué pendant le paiement simulé ; la fin du paiement n'écrase plus une autre modification |
| 4 | « Remettre les données d'exemple » garde aussi le téléphone de la cliente |
