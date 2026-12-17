# Carnet · POC : le calcul, sans écran

## Pourquoi un POC
La partie risquée de la Tontine, c'est le calcul : qui doit combien, quand la caisse est complète, qui a reçu. Si elle est fausse, l'appli abîme la confiance du groupe, et une belle interface n'y changera rien. On la prouve donc **seule**, avant tout écran.

## La demande donnée à Claude

> Dans `tontine/poc`, écris un module JavaScript sans interface, `calcul.js`, pour une tontine tournante : tous les membres cotisent le même montant à chaque tour, un membre reçoit la caisse à chaque tour, un tour par membre, dans un ordre choisi ou tiré au sort. Rythme chaque semaine ou chaque mois à partir d'une date de départ. Fonctions : date de chaque tour, caisse du tour, noter un paiement (espèces ou Mobile Money), remettre la caisse seulement si elle est complète, tour en cours, retardataires, bilan par membre. Le module ne touche aucun argent : il note seulement.
> **Écris d'abord les tests** (`calcul.test.js`) avec ces cas : 4 membres à 5 000 FCFA → caisse de 20 000 FCFA ; départ le 31 janvier au mois → tour 2 le 28 février ; payer deux fois ne compte qu'une fois ; remise refusée s'il manque de l'argent ; à la fin du cycle, chacun a versé autant qu'il a reçu. Puis écris le code jusqu'à ce que tous les tests passent.

## Ce qui s'est passé
- Les 10 tests ont été écrits avant le code ; ils échouaient tous (le module n'existait pas), puis ils sont tous passés.
- Les cas difficiles avaient été **nommés dans la demande** (fin de mois, double paiement, caisse incomplète) : c'est pour ça qu'ils n'ont pas coincé.
- Une simulation (`node simulation.js`) déroule un cycle complet dans le terminal.

## L'astuce à retenir
**Donnez à l'IA les cas limites dans votre demande.** Elle code très bien le cas normal ; ce sont les situations du terrain (le mois de février, le membre qui paie deux fois, la caisse incomplète) qu'elle oublie si vous ne les citez pas. Et faites-lui écrire les tests **avant** le code : vous lisez les tests, pas le code.
