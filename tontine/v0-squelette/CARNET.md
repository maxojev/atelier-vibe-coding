# Carnet · v0 : le squelette

## Ce qu'on veut montrer
Ce que l'IA produit quand on ne lui donne **aucune direction** : ni style, ni consignes, ni contexte.

## La demande donnée à Claude

> Crée une application web React pour gérer une tontine : une page d'accueil avec le nom de la tontine et la caisse, et une page avec la liste des membres. Utilise des données d'exemple : 10 commerçantes d'un marché de Cotonou, 5 000 FCFA par semaine. Affiche cette mention : « Cet outil sert uniquement à tenir les comptes d'une tontine entre personnes qui se connaissent. Il ne collecte, ne conserve et ne transfère aucun argent. »

## Ce qui s'est passé
- L'appli marche du premier coup : accueil, membres, mention.
- Mais **le style a été choisi par l'IA** : dégradé violet, emojis partout (✨ 💰 👥 📅), grosses ombres colorées, cartes arrondies. C'est l'allure qu'on retrouve dans des milliers d'applis générées : rien ne dit « tontine », ni « Cotonou ».
- Il n'y a **aucun fichier de consignes** (`CLAUDE.md`) : à chaque nouvelle demande, l'IA repartira de zéro sur le style, la langue, les règles du métier.

## L'astuce à retenir
**Une demande vague donne un résultat générique.** L'IA comble les trous avec ce qu'elle a vu le plus souvent. Si vous ne décrivez pas l'ambiance, la cible et les règles, elle les invente, et elle invente la même chose pour tout le monde.
