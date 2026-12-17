# Carnet · v4 : les tours

## Ce qu'on veut montrer
Une grosse fonction (l'ordre, la remise, l'historique) **découpée en petites demandes**, et une question métier tranchée par l'humain.

## Les demandes données à Claude

**1. La règle métier d'abord**
> Question laissée ouverte à la v3 : on ne doit pas pouvoir retirer du groupe un membre qui a déjà reçu la caisse, parce que ses cotisations restent dues aux autres. Ajoute cette règle dans `calcul.js` avec un message clair, et ses tests.

**2. La remise de la caisse**
> Dans l'onglet Tour, quand tout le monde a cotisé, affiche un bouton « Caisse remise à [nom] » ; après confirmation, le tour est noté comme remis et on passe au suivant. Tant qu'il manque de l'argent, affiche combien il manque, sans bouton.

**3. L'ordre et l'historique**
> Ajoute un onglet « Ordre » : la liste des tours avec le bénéficiaire et la date. Les tours déjà remis portent un tampon « Remis » et ne bougent plus ; les autres ont des flèches ↑ ↓ pour changer l'ordre, et un bouton « Tirer au sort l'ordre restant ». En dessous, un bilan : ce que chaque membre a versé et reçu. Écris d'abord les tests du déplacement et du tirage au sort.

## Ce qui a coincé
- **Un message pas neutre** : le premier message de refus disait « il doit encore ses cotisations… », alors que les membres sont surtout des femmes. Demande : « Écris les messages sans supposer si c'est un homme ou une femme. »
- **Cinq onglets en bas d'un petit écran**, c'était serré : « Calendrier » est devenu « Ordre ».
- **Le tableau du bilan coupait les noms** (« Afiwa M… ») parce que chaque case répétait « FCFA ». Le « FCFA » est passé dans l'en-tête des colonnes.

## L'astuce à retenir
**Découpez.** « Gère les tours » est une demande trop grosse : l'IA fait des choix à votre place. Trois demandes courtes (la règle, la remise, l'ordre), chacune testée, c'est plus rapide au total. Et **c'est vous qui tranchez les questions du métier** (peut-on retirer quelqu'un qui a déjà reçu ?) : l'IA les applique, elle ne les décide pas.
