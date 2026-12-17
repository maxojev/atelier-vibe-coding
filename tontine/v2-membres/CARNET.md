# Carnet · v2 : membres et règles

## Ce qu'on veut montrer
La première vraie fonction, et des données qui restent sur le téléphone quand on ferme l'appli.

## Les demandes données à Claude

**1. Les membres**
> Dans l'onglet Membres, permets d'ajouter un membre (nom et téléphone WhatsApp), de le modifier en touchant son nom, et de le retirer après confirmation. Pour le téléphone, reprends le composant `ChampTelephone` et `telephone.js` du projet Coiffeur (choix du pays, nombre de chiffres vérifié). Refuse un numéro déjà utilisé par un autre membre. Garde la tontine sur le téléphone, et écris d'abord les tests de la logique.

**2. Les règles du groupe**
> Ajoute un onglet « Réglages » : nom de la tontine, cotisation en FCFA, rythme (chaque semaine ou chaque mois), date du premier tour. Refuse un montant nul, négatif ou à virgule. Affiche la caisse par tour que ça donne avec le nombre de membres. Ajoute un lien discret pour remettre la tontine d'exemple.

## Ce qui a coincé
- **Le formulaire décalait les lignes du carnet.** Le trait bleu était dessiné sur le fond de la page : dès qu'un formulaire s'insérait dans la liste, toutes les lignes suivantes tombaient à côté. Demande de correction : « Quand je modifie un membre, les lignes du carnet en dessous sont décalées. Chaque ligne doit porter son propre trait. » Corrigé aussi dans la v1.
- **La marge rouge passait derrière les champs** des formulaires. Demande : « Les formulaires ne sont pas des pages lignées : utilise une feuille simple, sans marge. » Une classe `feuille` a été ajoutée et notée dans `CLAUDE.md`.
- Le reste est passé du premier coup, dont le refus du doublon de numéro, parce qu'il était **demandé**.

## L'astuce à retenir
**Réutilisez ce qui marche déjà.** Le choix du pays pour les numéros avait été construit et testé pour le Coiffeur : il a suffi de le nommer dans la demande. Et regardez vos écrans dans toutes les situations (liste vide, formulaire ouvert, nom très long) : c'est là que les défauts apparaissent.
