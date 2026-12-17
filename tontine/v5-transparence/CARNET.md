# Carnet · v5 : retards et transparence

## Ce qu'on veut montrer
La valeur de l'angle : **la confiance par la transparence**. Et de vrais messages WhatsApp.

## Les demandes données à Claude

**1. Les messages, d'abord en tests**
> Écris `messages.js` avec deux messages, et leurs tests avant le code :
> - un **rappel privé**, poli, pour un membre en retard : son nom, le montant, le tour et sa date, à qui revient la caisse, et « si vous avez déjà payé, dites-le-moi et je corrige » ;
> - un **point du tour** à partager dans le groupe : la caisse, qui a cotisé, et, si le tour est remis, à qui et quand, et le prochain tour.
> Reprends `whatsapp.js` du projet Coiffeur pour les liens, et ajoute un lien de partage sans destinataire.

**2. L'écran**
> Dans l'onglet Tour : un bouton « Partager le point du tour dans le groupe WhatsApp » sous la caisse ; une section « Cotisations en retard » quand la date du tour est passée, avec un bouton « Rappel WhatsApp » par membre ; et un lien pour partager le récapitulatif du tour précédent.

## Ce qui s'est passé
- **La règle de `CLAUDE.md` a été respectée sans qu'on la répète** : le point partagé au groupe nomme ceux qui ont payé, mais pour les autres il dit seulement « 4 cotisations attendues ». C'est l'intérêt des consignes permanentes posées en v1. Un test vérifie que les noms des retardataires n'apparaissent jamais dans ce message.
- Le premier rappel tutoyait (« ta cotisation »). Choix du groupe : vouvoyer par défaut, c'est plus sûr entre membres qui ne sont pas tous proches.
- Le numéro togolais de Dédé (+228) part bien vers `wa.me/22890…` : l'indicatif saisi en v2 sert ici.

## L'astuce à retenir
**La fonction qui fait la différence est souvent petite.** Ici, quelques lignes de texte bien pensées (privé pour le rappel, discret pour le groupe) portent tout l'angle de l'appli. Ce n'est pas l'IA qui l'a trouvé : c'est la réflexion sur le terrain (la confiance, la honte publique), faite avant d'écrire le code.

## Pour la démo : le WhatsApp en vrai
Avant la séance, remplacez dans Membres le téléphone de deux membres par les numéros de deux volontaires. « Rappel WhatsApp » ouvre WhatsApp vers le premier ; « Partager le point du tour » vous laisse choisir le groupe ou la discussion où l'envoyer.
