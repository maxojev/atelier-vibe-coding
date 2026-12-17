# Fiche de tests · Étape 1 : réservation

L'IA écrit le code, vous vérifiez. Déroulez chaque scénario sur le téléphone et cochez-le s'il se passe exactement comme prévu. Sinon, décrivez à Claude ce que vous avez fait, ce que vous attendiez et ce que vous voyez.

**Avant de commencer :** ouvrez l'appli dans une fenêtre de navigation privée pour partir des données d'exemple.

## Le parcours normal

- [ ] **1.** Onglet Rendez-vous, je choisis « Tresses simples ». → L'écran « Choisissez un créneau » s'affiche, avec « Étape 2 sur 3 » et le service rappelé en haut.
- [ ] **2.** J'appuie sur « Choisir » dans la carte « Premier créneau libre ». → Cette heure est sélectionnée (en noir) et le bouton « Continuer » devient actif.
- [ ] **3.** « Continuer », je saisis un nom et `01 97 12 34 56`, puis « Envoyer la demande ». → « Demande envoyée » s'affiche avec le bon service, le bon jour et la bonne heure.
- [ ] **4.** « Retour » à l'étape 2 puis à l'étape 1. → Je reviens en arrière sans perdre l'appli.

## Les disponibilités

- [ ] **5.** Le premier jour de la liste. → Plusieurs heures sont barrées et je ne peux pas les choisir.
- [ ] **6.** Le troisième jour. → Il est marqué « Fermé » ; le motif s'affiche et aucune heure n'est proposée.
- [ ] **7.** Aujourd'hui. → Les heures déjà passées ne sont pas proposées.
- [ ] **8.** Je choisis « Nattes avec mèches » (3 h). → Aucune heure après 16h00 : le service doit finir avant la fermeture à 19h.
- [ ] **9.** Je refais une réservation sur l'heure que je viens de prendre. → Cette heure est maintenant barrée.

## Les erreurs de saisie

- [ ] **10.** J'envoie sans nom. → « Indiquez votre nom. »
- [ ] **11.** Bénin, `97 12 34 56` (8 chiffres). → « Un numéro au Bénin compte 10 chiffres (ex. 01 97 12 34 56). »
- [ ] **12.** Je choisis Togo dans la liste. → L'exemple dans la case devient `90 12 34 56`, et un numéro à 8 chiffres est accepté.

## Les écrans

- [ ] **13.** Sur ordinateur (fenêtre large). → Les onglets sont en haut, l'accueil est en deux colonnes, les jours tiennent sur une ligne.
- [ ] **14.** Sur téléphone. → Les onglets sont en bas ; aucun texte ne déborde ni ne se coupe en fin de ligne.
