# Fiche de tests · v5 : retards et transparence

**Avant de commencer :** Réglages, « Remettre la tontine d'exemple » (le tour 3 date d'il y a deux jours ; 4 membres n'ont pas cotisé). Pour les tests WhatsApp, mettez votre numéro ou celui d'un volontaire à Dédé Akakpo (Membres).

## Les retards
- [ ] **1.** Onglet Tour. → Section « Cotisations en retard » avec Dédé, Grâce, Honorine et Irène.
- [ ] **2.** Je note la cotisation de Dédé. → Dédé disparaît de la section des retards.
- [ ] **3.** « Rappel WhatsApp » sur la ligne de Dédé. → WhatsApp s'ouvre vers son numéro, avec un message poli qui vouvoie, donne 5 000 FCFA, le tour 3 et sa date ; après « Envoyer », **le téléphone de Dédé le reçoit**.
- [ ] **4.** Réglages : je mets la date du premier tour dans le futur. → La section des retards disparaît (la date du tour n'est pas passée).

## La transparence
- [ ] **5.** « Partager le point du tour dans le groupe WhatsApp ». → WhatsApp demande à qui envoyer ; le message donne la caisse et « Cotisations notées : 6 sur 10 », **sans aucun nom** (ni ceux qui ont payé, ni les autres).
- [ ] **6.** « Partager le récapitulatif du tour 2 ». → Le message dit à qui la caisse a été remise, combien et quand, que les 10 membres ont cotisé, et annonce le tour 3.
- [ ] **7.** Je complète le tour 3 et je remets la caisse. → Le lien propose maintenant le récapitulatif du tour 3, qui annonce le tour 4 et son bénéficiaire.
- [ ] **8.** Sur ordinateur. → Les liens ouvrent WhatsApp Web (ou l'application WhatsApp si elle est installée).

## Après la revue : la robustesse
- [ ] **9.** Réglages, cotisation `10 000` alors que des cotisations sont notées pour ce tour. → Message « Des cotisations sont déjà notées pour ce tour… » ; rien ne change.
- [ ] **10.** Réglages, rythme « Chaque mois ». → Message « Des caisses ont déjà été remises : on ne peut plus changer le rythme… ».
- [ ] **11.** Membres. → « Le cycle a commencé (2 caisses remises) : un nouveau membre entrera au prochain cycle. » à la place du bouton d'ajout.
- [ ] **12.** Membres, Dédé Akakpo, « Retirer du groupe ». → La confirmation rappelle ce qu'il a versé ; ensuite il apparaît sous « Ont quitté le groupe », et dans le bilan de l'onglet Ordre avec « (parti) ».
- [ ] **13.** Membres, Esther Dossou (bénéficiaire du tour en cours), « Retirer du groupe ». → Refusé : « terminez d'abord ce tour ».
- [ ] **14.** Réglages, « Télécharger une copie », puis « Commencer ma propre tontine », puis « Restaurer une copie » avec le fichier. → Le carnet de Dantokpa revient à l'identique.
- [ ] **15.** Réglages, « Commencer ma propre tontine », j'annule la confirmation. → Rien n'est effacé.
- [ ] **16.** Je passe de l'onglet Ordre à Membres, puis bouton « retour » du téléphone. → Je reviens sur Ordre, l'appli ne se ferme pas.
- [ ] **17.** Sur un téléphone de 360 px de large. → Aucun nom de membre n'est coupé ; les boutons « Espèces » et « MoMo » se touchent facilement.
- [ ] **18.** Je termine tous les tours. → Réglages propose « Commencer un nouveau cycle » : mêmes membres, même ordre, tours remis à zéro.
