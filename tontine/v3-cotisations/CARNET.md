# Carnet · v3 : cotisations et caisse

## Ce qu'on veut montrer
Les règles du métier entrent dans l'appli : qui a cotisé, combien il y a dans la caisse. Et on vérifie ce que l'IA calcule.

## Les demandes données à Claude

**1. Brancher le calcul du POC**
> Reprends `tontine/poc/calcul.js` et ses tests tels quels dans l'appli. Les tours doivent suivre les membres : un nouveau membre a son tour à la fin, un membre retiré perd le sien, et les dates se recalculent si le rythme ou la date de départ change. Écris les tests de cette synchronisation avant le code.

**2. L'écran du tour**
> Ajoute un onglet « Tour » : le numéro et la date du tour en cours, à qui revient la caisse, la caisse notée sur la caisse attendue avec une barre de progression, et la liste des membres. Pour chaque membre qui n'a pas payé, deux boutons « Espèces » et « MoMo » ; quand il a payé, un tampon rouge « Payé · MoMo ». Toucher le tampon efface la cotisation après confirmation (en cas d'erreur). L'appli note, elle n'encaisse rien. Sur le Carnet, résume le tour en cours avec un lien vers cet onglet.

## Ce qui a coincé
- **Un membre retiré restait compté dans la caisse.** Quand on retirait un membre qui avait déjà payé ce tour, sa cotisation restait dans la caisse : 55 000 FCFA « notés » pour 45 000 attendus. Un test a été écrit pour reproduire le problème (il échouait), puis la correction l'a fait passer.
- **Une vraie question métier est apparue** : si on retire la personne qui devait recevoir la caisse de ce tour, la caisse passe automatiquement à la suivante. Est-ce ce que veut le groupe ? L'IA ne pose pas la question : c'est à nous de la trancher. Réponse dans la v4.
- Deux détails d'écran sur téléphone : le bloc de la caisse se coupait mal, et la date du premier tour débordait de sa ligne de carnet. Remplacée par « Tours : 1 sur 10 ».

## L'astuce à retenir
**Quand vous trouvez un défaut, demandez d'abord un test qui le reproduit, puis la correction.** Le défaut ne reviendra pas sans que les tests le signalent. Et à chaque nouvelle fonction, posez-vous la question « que se passe-t-il si… ? » (un membre part, quelqu'un paie deux fois, on se trompe de bouton) : l'IA code ce qu'on lui dit, pas les conséquences.
