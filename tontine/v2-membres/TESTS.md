# Fiche de tests · v2 : membres et règles

**Avant de commencer :** Réglages, « Remettre la tontine d'exemple ». Les scénarios de la v1 doivent toujours passer.

## Les membres
- [ ] **1.** Membres, « Ajouter un membre », Togo, `92 45 67 81`, « Ajouter ». → Le membre apparaît en 11e position, avec `+228 92 45 67 81`.
- [ ] **2.** J'ajoute un membre avec le numéro d'Afiwa Mensah (`01 97 11 22 33`, Bénin). → « Ce numéro est déjà celui de Afiwa Mensah. », rien n'est ajouté.
- [ ] **3.** Je laisse le nom vide. → « Indiquez le nom du membre. »
- [ ] **4.** Je touche « Bella Houngbo », je change son nom, « Enregistrer ». → Le nouveau nom s'affiche à la même place ; les lignes du carnet restent alignées pendant la modification.
- [ ] **5.** Je touche un membre, « Retirer du groupe », je confirme. → Il disparaît et le compte des membres baisse de 1.

## Les règles
- [ ] **6.** Réglages, cotisation `2 000`, « Chaque mois », « Enregistrer les règles ». → « Règles enregistrées. » ; le Carnet affiche « 2 000 FCFA / mois » et une caisse de 20 000 FCFA (10 membres).
- [ ] **7.** Cotisation `0`, puis `1500,5`. → Le même message d'erreur sur le montant ; rien n'est enregistré.
- [ ] **8.** Je ferme l'appli et je la rouvre. → Les membres et les règles modifiés sont toujours là.
