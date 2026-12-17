# Installation avant la formation

**Pour qui :** le pilote technique de chaque groupe, sur l'ordinateur qu'il apportera.
**Durée :** environ 45 minutes, dont une partie de téléchargement. Faites-le **avec une bonne connexion**, au moins quelques jours avant la formation.
**À la fin :** l'application Coiffeur s'ouvre sur votre ordinateur et sur votre téléphone, et Claude Code peut la modifier.

Si une étape bloque, notez le message d'erreur exact (une photo de l'écran suffit) et envoyez-le à : maxojev@yahoo.fr.

---

## Étape 1 : installer Node.js

Node.js fait tourner les applications sur votre ordinateur.

1. Allez sur [nodejs.org](https://nodejs.org) et téléchargez la version marquée **LTS**.
2. Lancez le fichier téléchargé et acceptez les choix proposés jusqu'à la fin.
   - **Windows** : si une case propose d'installer des « outils pour modules natifs » (*Tools for Native Modules*), laissez-la **décochée**.

## Étape 2 : installer Git

Git sert à récupérer le dépôt de la formation.

- **Windows** : téléchargez Git sur [git-scm.com](https://git-scm.com/downloads/win), lancez-le et acceptez tous les choix par défaut.
- **macOS** : ouvrez l'application **Terminal** (dans Applications > Utilitaires), tapez `git --version` puis Entrée. Si macOS propose d'installer les « outils de ligne de commande », acceptez et attendez la fin.

## Étape 3 : ouvrir un terminal et vérifier

- **Windows** : menu Démarrer, tapez `cmd`, ouvrez **Invite de commandes**.
- **macOS** : ouvrez **Terminal**.

Tapez ces trois lignes, une par une, chacune suivie d'Entrée :

```
node --version
npm --version
git --version
```

Chaque ligne doit afficher un numéro de version (par exemple `v22.12.0`). Pour Node, il faut au moins la version **20.19**.

## Étape 4 : récupérer le dépôt et tout installer

Dans le même terminal, tapez une ligne à la fois :

```
cd Documents
git clone https://github.com/maxojev/atelier-vibe-coding.git
cd atelier-vibe-coding
npm install
```

`npm install` télécharge ce qu'il faut pour les applications. Cela peut prendre plusieurs minutes. Il doit finir par une ligne du type `added 30 packages`, sans le mot `ERR`.

C'est la **seule** étape qui a besoin d'Internet. Ensuite, les applications marchent hors ligne.

## Étape 5 : lancer l'application Coiffeur

Toujours dans le dossier `atelier-vibe-coding`, tapez :

```
npm run coiffeur
```

Le terminal affiche deux adresses :

```
➜  Local:   http://localhost:5173/
➜  Network: http://192.168.1.25:5173/
```

1. **Sur l'ordinateur** : ouvrez votre navigateur et allez à l'adresse **Local**. L'écran d'accueil du « Salon Belle Tresse » doit s'afficher.
2. **Sur le téléphone** : connectez-le au **même Wi-Fi** que l'ordinateur, puis ouvrez dans son navigateur l'adresse **Network** (vos chiffres seront différents).
   - **Windows** : si une fenêtre du pare-feu demande d'autoriser Node.js, cochez **Réseaux privés** et cliquez sur **Autoriser**.

Pour arrêter l'application : revenez dans le terminal et appuyez sur **Ctrl + C**.

> **Comment le téléphone voit l'application sans Internet ?** L'ordinateur sert l'application sur le réseau Wi-Fi, comme un petit serveur. Le téléphone la demande directement à l'ordinateur, par l'adresse Network : rien ne passe par Internet. Il faut seulement que les deux appareils soient sur le **même réseau**. Le partage de connexion d'un téléphone suffit, même sans forfait de données : l'ordinateur et les autres téléphones s'y connectent. En dernier recours, le navigateur de l'ordinateur peut imiter un écran de téléphone (touche **F12**, puis l'icône téléphone).

## Étape 6 : installer l'application Claude et tester Claude Code

1. Téléchargez l'application Claude pour ordinateur sur [claude.com/download](https://claude.com/download) et installez-la.
2. Connectez-vous avec les identifiants du compte de votre groupe, envoyés avec cette procédure.
3. Cliquez sur l'onglet **Code**, puis choisissez le dossier `Documents/atelier-vibe-coding/coiffeur/atelier`.
4. Écrivez cette demande, puis envoyez-la :

   > Change le nom du salon en « Salon Test » sur la page d'accueil.

5. Claude modifie le fichier. Relancez `npm run coiffeur` si vous l'aviez arrêté, et vérifiez dans le navigateur que le nom a changé.
6. Remettez le projet comme au départ avec :

   ```
   npm run secours -- 0
   ```

---

## Liste de vérification finale

- [ ] `node --version` affiche 20.19 ou plus
- [ ] `git --version` affiche une version
- [ ] `npm install` s'est terminé sans `ERR`
- [ ] L'application Coiffeur s'ouvre sur l'ordinateur
- [ ] L'application Coiffeur s'ouvre sur le téléphone
- [ ] Claude Code a modifié le nom du salon
- [ ] Le projet a été remis à zéro avec `npm run secours -- 0`

Si toutes les cases sont cochées, vous êtes prêt. Le jour J, apportez l'ordinateur chargé, son chargeur et votre téléphone.

---

## Si ça bloque

| Problème | Solution |
| --- | --- |
| `'node' n'est pas reconnu…` ou `command not found: node` | Fermez le terminal, rouvrez-le et réessayez. Sinon, réinstallez Node.js (étape 1) puis redémarrez l'ordinateur. |
| `'git' n'est pas reconnu…` | Même chose avec Git (étape 2). |
| Windows, PowerShell : `npm.ps1 ne peut pas être chargé…` | Utilisez l'**Invite de commandes** (`cmd`) au lieu de PowerShell. |
| `npm install` s'arrête avec `ETIMEDOUT` ou `network` | La connexion a coupé. Relancez `npm install` : il reprend là où il s'est arrêté. |
| `Port 5173 is in use` | L'application tourne déjà dans un autre terminal. Fermez-le ou utilisez l'adresse qu'il affiche. |
| Le téléphone n'ouvre pas l'adresse Network | Vérifiez que le téléphone et l'ordinateur sont sur le même Wi-Fi. Beaucoup de Wi-Fi publics (hôtels, salles de conférence) empêchent les appareils de se voir entre eux : utilisez le partage de connexion d'un téléphone et connectez-y l'ordinateur. |
| L'onglet Code n'apparaît pas dans l'application Claude | Vérifiez que vous êtes connecté avec le compte fourni, et que l'application est à jour. |
