# Carnet de tontine · documentation fonctionnelle

Ce que fait l'application à chaque version, écran par écran. Les règles de gestion (RG-T…) et exigences communes (EC-…) renvoient au cahier des charges.

> Le carnet sert uniquement à tenir les comptes d'une tontine entre personnes qui se connaissent. Il ne collecte, ne conserve et ne transfère aucun argent.

Données d'exemple : la « Tontine des commerçantes de Dantokpa », 10 membres (numéros béninois et togolais), 5 000 FCFA chaque semaine. Chaque version garde ses données sous sa propre clé (`tontine-vN`).

---

## POC · le calcul

Module sans écran (`poc/calcul.js`), testé. Simulation d'un cycle complet dans le terminal : `npm run poc`.

| Fonction | Rôle |
| --- | --- |
| `nouvelleTontine`, `avecOrdre` | Crée les tours à partir de l'ordre des bénéficiaires |
| `dateDuTour` | Date du tour n, à la semaine ou au mois (fin de mois gérée) |
| `payer`, `annulerPaiement` | Note ou efface une cotisation (une seule par membre et par tour) |
| `caisseDuTour`, `attenduParTour`, `peutRemettre`, `remettre` | Caisse, caisse attendue, remise seulement si complète |
| `tourEnCours`, `retardataires`, `bilanMembres`, `tirageAuSort` | Tour en cours, retards, versé et reçu par membre, ordre au hasard |

---

## v0 · le squelette

| Écran | Contenu |
| --- | --- |
| Accueil | Bandeau en dégradé violet avec le nom et la caisse par tour ; deux cartes (membres, cotisation) ; mention |
| Membres | Liste des 10 membres avec initiale et téléphone |

Allure volontairement générique (dégradés, emojis, ombres colorées) : c'est ce que l'outil produit sans direction. Données en lecture seule. Pas de fichier de consignes.

---

## v1 · la direction visuelle

Même contenu que la v0, présenté comme le cahier de la trésorière : papier crème, marge rouge, lignes bleues, titres à empattements, chiffres alignés. Onglets « Carnet » et « Membres » ; en-tête « Carnet de tontine ».

| Écran | Contenu |
| --- | --- |
| Carnet | Nom de la tontine, nombre de membres ; lignes « Cotisation », « Caisse par tour », « Premier tour » ; bouton « Voir les membres » ; mention |
| Membres | Membres numérotés dans la marge, nom et téléphone sur les lignes |

Apparaît le fichier de consignes `CLAUDE.md` (angle, règles, style).

---

## v2 · membres et règles

| Écran | Contenu |
| --- | --- |
| Membres | Toucher un nom ouvre sa fiche (nom, téléphone avec pays) : « Enregistrer », « Annuler », « Retirer du groupe » (après confirmation). « Ajouter un membre » ouvre une fiche vide |
| Réglages (nouvel onglet) | Nom de la tontine, cotisation en FCFA, rythme (chaque semaine / chaque mois), date du premier tour ; caisse par tour calculée ; « Enregistrer les règles » ; « Remettre la tontine d'exemple » |

**Règles** : RG-T07. Messages : « Indiquez le nom du membre. », « Ce numéro est déjà celui de … », « La cotisation doit être un montant en FCFA supérieur à 0. », « Donnez un nom à la tontine. », « Choisissez la date du premier tour. »

**Données** : la tontine (nom, cotisation, rythme, départ, membres) est enregistrée à chaque modification.

---

## v3 · cotisations et caisse

| Écran | Contenu |
| --- | --- |
| Tour (nouvel onglet) | « Tour N sur M · date » ; « La caisse revient à … » ; caisse notée sur caisse attendue, avec une barre ; liste des membres : boutons « Espèces » et « MoMo » tant que la cotisation n'est pas notée, puis tampon rouge « Payé · MoMo » (le toucher efface la cotisation après confirmation) |
| Carnet | Ligne « Tours : N sur M » ; carte du tour en cours (bénéficiaire, caisse, « Noter les cotisations ») |

**Règles** : RG-T01 à RG-T03 ; les tours suivent les membres et les règles (RG-T06, sauf le refus de retrait, ajouté en v4).

**Données** : la tontine porte ses tours (numéro, bénéficiaire, date, cotisations, date de remise). Exemple : le tour 1 a eu lieu il y a deux jours, 6 cotisations sur 10.

---

## v4 · les tours

| Écran | Contenu |
| --- | --- |
| Tour | Si la caisse est complète : « Caisse remise à … » (après confirmation), le tour suivant commence ; sinon « Il manque N FCFA avant de pouvoir remettre la caisse » |
| Ordre (nouvel onglet) | Les tours avec bénéficiaire et date ; tampon « Remis » sur les tours remis ; flèches ↑ ↓ sur les autres ; « Tirer au sort l'ordre restant » ; tableau « Bilan par membre » (versé, reçu) |
| Membres | Retirer un membre qui a déjà reçu la caisse est refusé, avec un message |

**Règles** : RG-T04 à RG-T06, RG-T10. Exemple : tours 1 et 2 remis ; tour 3 en cours pour Esther Dossou, 6 cotisations sur 10.

---

## v5 · retards et transparence

| Écran | Contenu |
| --- | --- |
| Tour, sous la caisse | « Partager le point du tour dans le groupe WhatsApp » : WhatsApp demande à qui envoyer |
| Tour, « Cotisations en retard » | Quand la date du tour est passée : chaque membre sans cotisation, avec « Rappel WhatsApp » (message privé vers son numéro) |
| Tour, en bas | « Partager le récapitulatif du tour précédent (caisse remise) » |

**Messages** :
- **Rappel** (privé, vouvoyé) : nom, nom de la tontine, montant, tour et date, à qui revient la caisse, « si vous avez déjà payé, dites-le-moi et je corrige ».
- **Point du tour** (groupe) : tontine, tour et date ; caisse et bénéficiaire avec « Cotisations notées : N sur M » pendant le tour ; ou montant remis, date et « Les M membres ont cotisé » une fois remis, avec le prochain tour. **Aucun nom de membre**, pour ne rien laisser deviner.

**Règles** : RG-T08, RG-T09.

---

## Ajouts après la revue du 17 décembre

| Version | Ajout |
| --- | --- |
| POC, v3 et suivantes | Chaque cotisation garde son montant et chaque remise le montant remis : changer la cotisation ne réécrit plus le passé. Une caisse ne se remet qu'une fois, et seulement pour le tour en cours ; on ne note rien sur un tour remis |
| v1 et suivantes | Lignes de carnet extensibles (noms jamais coupés), bords bien visibles, zones à toucher de 44 px, champs en 16 px, focus visible ; icône et manifeste |
| v3 et suivantes | Retirer un membre le garde dans l'historique, « parti » (section « Ont quitté le groupe », bilan avec « (parti) ») ; ses cotisations des tours non remis ne comptent plus. Réglages : cotisation modifiable seulement au début d'un tour ; « Commencer ma propre tontine » (carnet vide) ; copie de sécurité (télécharger, restaurer) ; données abîmées mises de côté ; écran de secours ; bouton « retour » du téléphone ; alerte si une sauvegarde échoue |
| v4 et suivantes | Pas de nouveau membre après la première remise (« un nouveau membre entrera au prochain cycle ») ; le bénéficiaire du tour en cours ne peut pas être retiré une fois des cotisations notées ; rythme et date de départ figés après la première remise ; dates avec l'année et montant remis dans l'onglet Ordre ; « Commencer un nouveau cycle » quand le cycle est terminé |
| v5 | Le point du tour partagé au groupe ne nomme plus personne : « Cotisations notées : 6 sur 10 » pendant le tour, « Les 10 membres ont cotisé » au récapitulatif d'un tour remis |
