# Guide formateur

Pour préparer, modifier et présenter les applications du dépôt. Les participants n'en ont pas besoin : eux suivent [INSTALLATION.md](INSTALLATION.md) et [README.md](README.md).

## 1. Démarrage rapide (10 minutes)

```
git clone https://github.com/maxojev/atelier-vibe-coding.git
cd atelier-vibe-coding
npm install
npm test
npm run etape -- 4
```

- `npm test` doit finir par `fail 0`.
- `npm run etape -- 4` lance la version finale du Coiffeur ; ouvrez l'adresse **Local** sur l'ordinateur et **Network** sur le téléphone.
- Pour présenter une autre étape : `npm run etape -- 0` à `npm run etape -- 4`. Ctrl + C pour arrêter.

| Commande | À quoi elle sert |
| --- | --- |
| `npm run etape -- N` | Lancer l'étape N (démonstration, vérification) |
| `npm run coiffeur` | Lancer l'atelier, là où travaille un groupe |
| `npm run secours -- N` | Remettre l'atelier à l'étape N (le travail en cours est sauvegardé) |
| `npm run propager -- N` | Reporter dans les étapes suivantes ce qui a changé dans l'étape N |
| `npm test` | Tests automatiques de la logique, toutes étapes confondues |
| `npm run demo` | Menu des versions de la Tontine, sans Internet (port 5180) |
| `npm run poc` | Le POC de la Tontine : le calcul seul, dans le terminal |

**Sans taper de commandes.** Ouvrez la racine du dépôt dans l'onglet **Code** de l'application Claude. Le fichier `.claude/launch.json` déclare une prévisualisation par étape (`etape-0` à `etape-4`, `atelier`) : démarrez-les depuis le menu **Dev servers** du panneau Navigateur, ou avec ces raccourcis :

| Raccourci | Ce que fait Claude |
| --- | --- |
| `/demo tontine` | Lance le menu des versions de la Tontine et rappelle le déroulé |
| `/demo 3` | Lance l'étape 3 du Coiffeur et rappelle ce qu'elle ajoute |
| `/verifier` | Tests, compilation de chaque étape, atelier revenu au squelette, état Git |
| `/propager 1` | Reporte la modification de l'étape 1 dans les suivantes et résout les conflits |

Les groupes, eux, ouvrent `coiffeur/atelier`, qui a ses propres raccourcis : `/lancer`, `/tester`, `/secours N`. Ils se trouvent dans `coiffeur/atelier/.claude/` et ne sont jamais effacés par `/secours`.

## 2. La carte du dépôt

Chaque étape est une application complète. Chacune reprend la précédente et ajoute une fonction.

| Étape | Ce qu'elle ajoute | Fichiers propres à l'étape |
| --- | --- | --- |
| 0 · squelette | Accueil, services, page Rendez-vous à construire | — |
| 1 · réservation | Réservation en 3 écrans, disponibilités simulées | `creneaux.js`, `rendezvous.js`, `telephone.js`, `ChoixCreneau`, `ChampTelephone` |
| 2 · agenda | Onglet Agenda : confirmer, annuler | `pages/Agenda.jsx` |
| 3 · paiement | Validation puis acompte, WhatsApp réel | `paiement.js`, `whatsapp.js`, `messages.js`, `Paiement`, `MesRendezVous`, `ReglageWhatsApp` |
| 4 · final | Annulation cliente, résumé du jour, remise à zéro | `resumeDuJour`, `reinitialiser` |

Ce qui diffère **volontairement** d'une étape à l'autre, et ne doit jamais être aligné :
- le nom dans `package.json` (`coiffeur-etape-N`) et la clé `CLE_STOCKAGE` dans `stockage.js` ;
- les statuts : `confirmé` aux étapes 1–2, `validé` / `réservé` aux étapes 3–4 ;
- les onglets de `App.jsx` (pas d'Agenda avant l'étape 2) ;
- la fiche `TESTS.md` et le fichier `CLAUDE.md`, propres à chaque étape.

## La Tontine

Voir [tontine/README.md](tontine/README.md) pour le déroulé. Les versions `tontine/v0-…` à `v5-…` suivent la même règle d'or que le Coiffeur. Pour propager une modification d'une version de la Tontine aux suivantes, l'outil `npm run propager` ne couvre pour l'instant que le Coiffeur : demandez à Claude de faire la même fusion à trois versions sur les dossiers `tontine/`.

## 3. La règle d'or

**On corrige toujours dans l'étape la plus ancienne concernée, puis on propage vers l'avant.**

- Un défaut de style ou d'accueil → étape 0, puis `npm run propager -- 0` (va aussi dans l'atelier).
- Un défaut de la réservation → étape 1, puis `npm run propager -- 1`.
- Une nouvelle fonction qui n'existe qu'à partir de l'étape 3 → on l'ajoute dans l'étape 3, puis `npm run propager -- 3` pour la reporter dans la 4. On ne la reporte jamais en arrière.

Ne modifiez jamais d'abord une étape avancée en espérant « redescendre » ensuite : c'est ainsi qu'on perd la cohérence.

## 4. Passer une modification de la vN à la vN+1, pas à pas

1. **Partir d'un dépôt propre** : `git status` ne doit rien montrer. Sinon, faites d'abord un commit.
2. **Modifier l'étape N**, et seulement elle (à la main ou avec Claude). Vérifiez-la : `npm run etape -- N` et sa fiche `TESTS.md`.
3. **Propager** : `npm run propager -- N`. Pour chaque fichier et chaque étape suivante, l'outil dit :
   - `fusionné` : la modification a été appliquée, le reste de l'étape est intact ;
   - `copié` : nouveau fichier, ajouté aux étapes suivantes ;
   - `conflit` : l'étape suivante a modifié les mêmes lignes ; le fichier contient des blocs `<<<<<<<` à résoudre ;
   - `à supprimer ?` : fichier supprimé dans l'étape N, à retirer à la main si besoin.
4. **Résoudre les conflits** : dans l'application Claude, onglet Code ouvert à la racine du dépôt, tapez `/propager N` (vous pouvez aussi lui confier directement le point 3 : il lance la propagation lui-même). Claude résout chaque conflit en gardant **la modification de l'étape N et la logique propre à l'étape suivante**. Relisez ce qu'il propose.
5. **Vérifier** : `npm test`, puis `npm run etape -- K` pour chaque étape touchée, et sa fiche `TESTS.md`.
6. **Enregistrer** : un seul commit pour la modification et sa propagation, par exemple « Réservation : nouveau titre, propagé aux étapes 2 à 4 ».

**Comment ça marche.** L'outil compare l'étape N **avant** (dernier commit) et **après** (vos fichiers) ; il applique seulement cette différence aux étapes suivantes (« fusion à trois versions », celle de Git). Ce que les étapes suivantes ont de propre n'est pas touché. Quand deux modifications tombent sur des lignes voisines, Git préfère signaler un conflit plutôt que de deviner.

## 5. Prompts utiles avec Claude Code

- « Dans `coiffeur/etapes/1-reservation`, [la modification]. Ne touche à aucune autre étape. »
- `/propager 1` : propager et résoudre les conflits.
- « Compare `coiffeur/etapes/2-agenda` et `coiffeur/etapes/3-paiement` et liste ce que l'étape 3 ajoute. » (utile pour préparer la démonstration)
- « Mets à jour `TESTS.md` de l'étape 3 pour cette nouvelle fonction. »

## 6. Avant la formation

- [ ] `npm test` : `fail 0`
- [ ] Chaque étape se lance (`npm run etape -- 0` à `4`) et sa fiche `TESTS.md` passe sur téléphone
- [ ] `npm run secours -- 0` : l'atelier est revenu au squelette
- [ ] Test WhatsApp réel fait avec deux volontaires (étape 4)
- [ ] Le dépôt est poussé sur GitHub et un clone neuf s'installe (`INSTALLATION.md`)
