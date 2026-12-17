# Installation avant la formation

**Pour qui :** le pilote technique de chaque groupe, sur l'ordinateur qu'il apportera.
**Durée :** environ 45 minutes, dont une partie de téléchargement. Faites-le **avec une bonne connexion**, au moins quelques jours avant la formation.
**À la fin :** l'application Coiffeur s'ouvre dans l'application Claude et sur votre téléphone, et Claude peut la modifier.

On installe deux outils à la main (étapes 1 et 2), puis **Claude fait le reste** : vous lui écrivez ce que vous voulez, il tape les commandes. Quand Claude demande l'autorisation de lancer une commande, acceptez.

Si une étape bloque, notez le message d'erreur exact (une photo de l'écran suffit) et envoyez-le à : maxojev@yahoo.fr.

---

## Étape 1 : installer Node.js

Node.js fait tourner les applications sur votre ordinateur.

1. Allez sur [nodejs.org](https://nodejs.org) et téléchargez la version marquée **LTS**.
2. Lancez le fichier téléchargé et acceptez les choix proposés jusqu'à la fin.
   - **Windows** : si une case propose d'installer des « outils pour modules natifs » (*Tools for Native Modules*), laissez-la **décochée**.

## Étape 2 : installer Git

Git sert à récupérer le dépôt de la formation. Claude en a aussi besoin sous Windows.

- **Windows** : téléchargez Git sur [git-scm.com](https://git-scm.com/downloads/win), lancez-le et acceptez tous les choix par défaut.
- **macOS** : ouvrez l'application **Terminal** (dans Applications > Utilitaires), tapez `git --version` puis Entrée. Si macOS propose d'installer les « outils de ligne de commande », acceptez et attendez la fin.

Redémarrez l'ordinateur après ces deux installations.

## Étape 3 : installer l'application Claude

1. Téléchargez l'application Claude pour ordinateur sur [claude.com/download](https://claude.com/download) et installez-la.
2. Connectez-vous avec les identifiants du compte de votre groupe, envoyés avec cette procédure.
3. Cliquez sur l'onglet **Code**.

## Étape 4 : récupérer le dépôt avec Claude

1. Dans l'onglet **Code**, choisissez votre dossier **Documents** comme dossier de travail.
2. Écrivez ce message à Claude, puis envoyez-le :

   > Vérifie que Node.js (version 20.19 ou plus) et Git sont installés. Puis récupère le dépôt https://github.com/maxojev/atelier-vibe-coding.git dans le dossier atelier-vibe-coding, lance `npm install` à sa racine, puis `npm test`. Dis-moi simplement si tout s'est bien passé.

3. Acceptez les commandes que Claude propose. Le téléchargement peut prendre plusieurs minutes. C'est la **seule** étape qui a besoin d'une bonne connexion : ensuite, les applications marchent hors ligne.

Claude doit vous répondre que tout s'est bien passé. S'il signale un problème, suivez ce qu'il propose, ou passez au plan B en bas de page.

## Étape 5 : ouvrir l'atelier et lancer l'application

1. Commencez une **nouvelle session** dans l'onglet **Code** et choisissez cette fois le dossier :
   `Documents/atelier-vibe-coding/coiffeur/atelier`
   C'est le dossier où votre groupe travaillera pendant toute la journée.
2. Tapez `/lancer` puis Entrée.
3. L'écran d'accueil du « Salon Belle Tresse » s'affiche dans le panneau **Navigateur** de Claude. S'il n'apparaît pas, cliquez sur **Ouvrir** dans la carte du serveur, ou appuyez sur **Ctrl + Maj + B** (Windows) / **Cmd + Maj + B** (Mac).
4. **Sur le téléphone** : connectez-le au **même Wi-Fi** que l'ordinateur, puis ouvrez dans son navigateur l'adresse que Claude vous donne (elle ressemble à `http://192.168.1.25:5173`).
   - **Windows** : si une fenêtre du pare-feu demande d'autoriser Node.js, cochez **Réseaux privés** et cliquez sur **Autoriser**.

> **Comment le téléphone voit l'application sans Internet ?** L'ordinateur sert l'application sur le réseau Wi-Fi, comme un petit serveur. Le téléphone la demande directement à l'ordinateur : rien ne passe par Internet. Il faut seulement que les deux appareils soient sur le **même réseau**. Le partage de connexion d'un téléphone suffit, même sans forfait de données.

## Étape 6 : tester que Claude modifie l'application

1. Écrivez à Claude :

   > Change le nom du salon en « Salon Test » sur la page d'accueil.

2. Regardez le panneau Navigateur : le nom a changé.
3. Remettez le projet comme au départ : tapez `/secours 0` et acceptez quand Claude vous le demande.

### Les raccourcis à connaître

| Tapez | Ce que fait Claude |
| --- | --- |
| `/lancer` | Démarre l'application et l'affiche, avec l'adresse pour le téléphone |
| `/tester` | Lance les tests puis vous fait dérouler la fiche `TESTS.md`, scénario par scénario |
| `/secours 2` | Remet le projet à l'étape 2 (ou 0, 1, 3, 4). Votre travail est sauvegardé |

---

## Liste de vérification finale

- [ ] Claude a récupéré le dépôt et `npm test` s'est bien passé
- [ ] `/lancer` affiche l'application dans le panneau Navigateur
- [ ] L'application s'ouvre sur le téléphone
- [ ] Claude a modifié le nom du salon
- [ ] Le projet a été remis à zéro avec `/secours 0`

Si toutes les cases sont cochées, vous êtes prêt. Le jour J, apportez l'ordinateur chargé, son chargeur et votre téléphone.

---

## Plan B : les mêmes étapes au terminal

Si Claude ne peut pas lancer les commandes, faites-les vous-même.

- **Windows** : menu Démarrer, tapez `cmd`, ouvrez **Invite de commandes**. **macOS** : ouvrez **Terminal**.
- Récupérer et installer :
  ```
  cd Documents
  git clone https://github.com/maxojev/atelier-vibe-coding.git
  cd atelier-vibe-coding
  npm install
  ```
- Lancer l'application : `npm run coiffeur` (dans le dossier `atelier-vibe-coding`), puis ouvrez l'adresse **Local** sur l'ordinateur et **Network** sur le téléphone. **Ctrl + C** pour arrêter.
- Revenir à une étape : `npm run secours -- 0`.

## Si ça bloque

| Problème | Solution |
| --- | --- |
| Claude dit que `node` ou `git` est introuvable | Fermez l'application Claude, redémarrez l'ordinateur et réessayez. Sinon, réinstallez Node.js (étape 1) ou Git (étape 2). |
| L'onglet Code n'apparaît pas | Vérifiez que vous êtes connecté avec le compte du groupe, et que l'application est à jour. |
| `npm install` s'arrête avec `ETIMEDOUT` ou `network` | La connexion a coupé. Demandez à Claude de relancer `npm install` : il reprend là où il s'est arrêté. |
| `/lancer` n'est pas reconnu | Vous n'êtes pas dans le bon dossier : la session doit être ouverte sur `atelier-vibe-coding/coiffeur/atelier`. |
| Windows, PowerShell : `npm.ps1 ne peut pas être chargé…` (plan B) | Utilisez l'**Invite de commandes** (`cmd`) au lieu de PowerShell. |
| Le téléphone n'ouvre pas l'adresse | Vérifiez que le téléphone et l'ordinateur sont sur le même Wi-Fi. Beaucoup de Wi-Fi publics (hôtels, salles de conférence) empêchent les appareils de se voir entre eux : utilisez le partage de connexion d'un téléphone et connectez-y l'ordinateur. |
