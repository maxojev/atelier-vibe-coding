# Carnet · v1 : la direction visuelle

## Ce qu'on veut montrer
La même appli que la v0, mais avec **une direction** donnée à l'IA : une ambiance tirée du terrain, et des consignes qu'elle relira à chaque demande.

## Les demandes données à Claude

**1. Les consignes permanentes**
> Crée un fichier `CLAUDE.md` avec les consignes de ce projet : c'est le carnet de la trésorière d'une tontine tournante au Bénin ou au Togo. L'appli ne touche jamais l'argent, ne recrute personne, ne fait pas de prêts, et n'affiche jamais publiquement les retardataires. Réponses en français simple, une fonction à la fois, fiche de tests après chaque fonction, rien chargé depuis Internet.

**2. La direction visuelle**
> Change complètement le style. L'appli doit ressembler au cahier d'écolier dans lequel les trésorières tiennent leurs comptes : papier crème ligné, marge rouge à gauche, écriture bleu encre, titres dans une police à empattements du téléphone, chiffres alignés. Plus tard, un tampon rouge « Payé ». Supprime les dégradés, les emojis et les ombres colorées. Range toutes les couleurs et les styles dans `index.css` avec des noms simples, et note cette direction dans `CLAUDE.md`. L'onglet Accueil s'appelle maintenant « Carnet ».

## Ce qui s'est passé
- Le contenu n'a pas bougé ; seule l'allure a changé. Mettez la v0 et la v1 côte à côte : la v1 « parle » à une trésorière de Dantokpa, la v0 à personne en particulier.
- Premier essai : le texte flottait entre les lignes du carnet et les noms longs passaient sur deux lignes. Correction demandée : « Le texte doit être posé sur les lignes du carnet, comme écrit à la main ; un nom trop long est coupé avec des points de suspension. »
- Il a fallu une petite fonction `formatJour` pour écrire « lundi 4 janvier » au lieu de « 2027-01-04 » : un détail que l'IA n'a pas proposé seule.
- À partir d'ici, chaque demande profite des consignes de `CLAUDE.md` : plus besoin de répéter le style, la langue ou les règles.

## L'astuce à retenir
**Décrivez une ambiance tirée de la vie de vos utilisateurs, pas un style générique.** « Moderne et joli » donne la v0. « Le cahier d'écolier de la trésorière » donne une identité. Et mettez ce qui doit durer dans un fichier de consignes (`CLAUDE.md`) : c'est la mémoire de votre projet.
