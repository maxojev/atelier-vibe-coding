# Fiche de tests de notre application

L'IA écrit le code, vous vérifiez. Après **chaque** fonction ajoutée, écrivez ici 3 à 5 scénarios, puis déroulez-les sur le téléphone. Cochez seulement ce qui se passe exactement comme prévu.

**Comment écrire un scénario :** ce que je fais → ce que je dois voir. Prévoyez toujours :
- le cas normal (tout se passe bien) ;
- au moins un cas limite : champ vide, mauvais numéro, jour fermé, créneau déjà pris, montant à zéro… ;
- un passage sur ordinateur et un sur téléphone.

**Astuce :** demandez à Claude « Propose les scénarios de test de cette fonction dans TESTS.md ». Relisez-les : c'est vous qui savez ce que la cliente et le salon attendent.

**Quand un test échoue :** décrivez à Claude ce que vous avez fait, ce que vous attendiez et ce que vous voyez. Une capture d'écran aide beaucoup.

## Ce qui marche déjà

- [ ] **1.** J'ouvre l'appli. → L'accueil affiche le nom du salon, son quartier et ses horaires.
- [ ] **2.** Onglet Services. → La liste des services s'affiche avec leur durée et leur prix en FCFA.
- [ ] **3.** Sur téléphone et sur ordinateur. → Les onglets sont en bas sur téléphone, en haut sur ordinateur.

## Fonction : …

- [ ] **4.** … → …
- [ ] **5.** … → …
