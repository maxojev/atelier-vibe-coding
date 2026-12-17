# Fiche de tests · Étape 3 : validation, acompte et WhatsApp

L'IA écrit le code, vous vérifiez. Déroulez chaque scénario sur le téléphone et cochez-le s'il se passe exactement comme prévu. Sinon, décrivez à Claude ce que vous avez fait, ce que vous attendiez et ce que vous voyez.

**Avant de commencer :** ouvrez l'appli dans une fenêtre de navigation privée. Les scénarios des étapes 1 et 2 doivent toujours passer. Pour les tests WhatsApp, prévoyez deux vrais numéros : un pour le salon (B), un pour la cliente (C).

## La règle de réservation

- [ ] **1.** Je réserve un créneau. → « Demande envoyée » ; le texte dit que le salon va valider, puis que l'acompte se paie dans « Mes prochains rendez-vous ».
- [ ] **2.** Onglet Rendez-vous. → « Mes prochains rendez-vous » affiche ma demande, « En attente du salon », sans bouton de paiement.
- [ ] **3.** Agenda, sur ce jour, « Valider ». → Le statut devient « Acompte à payer » et le bouton « Demander l'acompte sur WhatsApp » apparaît.
- [ ] **4.** Retour à l'onglet Rendez-vous. → Ma demande propose de payer l'acompte (30 % du prix, arrondi aux 500 FCFA : 1 500 FCFA pour des tresses à 5 000 FCFA).
- [ ] **5.** Je choisis Moov Money et je paie. → « Validez sur votre téléphone… » pendant 2 secondes, puis « Réservé », l'acompte payé et le reste à payer au salon.
- [ ] **6.** Agenda. → Le rendez-vous est « Réservé » avec l'acompte et l'opérateur ; le bouton propose un rappel WhatsApp.
- [ ] **7.** Une autre demande, « Refuser » dans l'Agenda. → Elle passe à « Annulé » et disparaît de « Mes prochains rendez-vous ».
- [ ] **8.** Paiement avec un numéro Mobile Money trop court. → « Le numéro Mobile Money semble incomplet. », rien n'est payé.

## WhatsApp, en vrai

- [ ] **9.** Agenda, carte « Numéro WhatsApp du salon » : je choisis Togo et je saisis 10 chiffres. → Un message demande 8 chiffres ; rien n'est enregistré.
- [ ] **10.** Je saisis le numéro de B, puis « Enregistrer ». → « Numéro enregistré. »
- [ ] **11.** Je réserve avec le numéro de C, puis « Prévenir le salon sur WhatsApp ». → WhatsApp s'ouvre vers B avec le message déjà écrit ; après « Envoyer », **le téléphone de B le reçoit**.
- [ ] **12.** Agenda, je valide, puis « Demander l'acompte sur WhatsApp ». → WhatsApp s'ouvre vers C avec le montant de l'acompte ; **C le reçoit**.
- [ ] **13.** Sur ordinateur. → Une phrase sous le bouton WhatsApp explique qu'il faut WhatsApp Web relié au téléphone.
