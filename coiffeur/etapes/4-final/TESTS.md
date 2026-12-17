# Fiche de tests · Étape 4 : version finale

L'IA écrit le code, vous vérifiez. Déroulez chaque scénario sur le téléphone et cochez-le s'il se passe exactement comme prévu. Sinon, décrivez à Claude ce que vous avez fait, ce que vous attendiez et ce que vous voyez.

**Avant de commencer :** Agenda, « Remettre les données d'exemple ». Les scénarios des étapes 1 à 3 doivent toujours passer.

## Le résumé du jour

- [ ] **1.** Agenda, premier jour. → Le résumé indique 4 rendez-vous, 20 500 FCFA attendus et 3 000 FCFA d'acomptes (juste après la remise à zéro ; les jours suivants, les exemples se décalent).
- [ ] **2.** Je refuse le rendez-vous de 17h30. → Le résumé passe à 3 rendez-vous et 19 000 FCFA attendus.
- [ ] **3.** Le troisième jour. → Le résumé est à zéro et le motif de fermeture s'affiche.

## L'annulation par la cliente

- [ ] **4.** Je réserve, puis dans « Mes prochains rendez-vous » : « Annuler ce rendez-vous », et je confirme. → Il disparaît de la liste.
- [ ] **5.** Agenda, sur ce jour. → Le rendez-vous est « Annulé », grisé, et ne compte plus dans le résumé.
- [ ] **6.** Je retourne réserver. → L'heure est de nouveau libre.
- [ ] **7.** « Annuler ce rendez-vous », puis je refuse la confirmation. → Rien ne change.

## La remise à zéro

- [ ] **8.** J'ai enregistré un numéro WhatsApp du salon, puis « Remettre les données d'exemple ». → Les 7 rendez-vous d'exemple reviennent ; le numéro du salon est conservé.
- [ ] **9.** Je reviens dans l'onglet Rendez-vous. → Mon numéro est déjà rempli à l'étape « Vos coordonnées ».
