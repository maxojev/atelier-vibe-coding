// Une tontine d'exemple : 10 commerçantes d'un marché de Cotonou, 5 000 FCFA chaque semaine.
import { nouvelleTontine, payer } from './calcul.js'
import { versCle } from './dates.js'

export const MENTION =
  "Cet outil sert uniquement à tenir les comptes d'une tontine entre personnes qui se connaissent. Il ne collecte, ne conserve et ne transfère aucun argent."

const exemple = {
  nom: 'Tontine des commerçantes de Dantokpa',
  montant: 5000,
  rythme: 'semaine',
  debut: '2027-01-04',
  membres: [
    { id: 'afiwa', nom: 'Afiwa Mensah', telephone: '+229 01 97 11 22 33' },
    { id: 'bella', nom: 'Bella Houngbo', telephone: '+229 01 61 40 52 18' },
    { id: 'cecile', nom: 'Cécile Adjovi', telephone: '+229 01 52 33 19 64' },
    { id: 'dede', nom: 'Dédé Akakpo', telephone: '+228 90 08 77 41' },
    { id: 'esther', nom: 'Esther Dossou', telephone: '+229 01 95 22 10 33' },
    { id: 'fatou', nom: 'Fatou Soulé', telephone: '+229 01 67 54 02 88' },
    { id: 'grace', nom: 'Grâce Agbodjan', telephone: '+229 01 90 41 26 75' },
    { id: 'honorine', nom: 'Honorine Kpadé', telephone: '+229 01 66 45 78 90' },
    { id: 'irene', nom: 'Irène Tchibozo', telephone: '+228 91 23 45 67' },
    { id: 'judith', nom: 'Judith Ahouansou', telephone: '+229 01 58 70 14 29' },
  ],
}

// Le premier tour a eu lieu il y a deux jours ; 6 membres sur 10 ont déjà cotisé.
export function tontineExemple(aujourdhui = new Date()) {
  const debut = new Date(aujourdhui)
  debut.setDate(debut.getDate() - 2)
  let tontine = nouvelleTontine({ ...exemple, debut: versCle(debut) })
  const dejaPaye = [['afiwa', 'especes'], ['bella', 'momo'], ['cecile', 'especes'], ['esther', 'momo'], ['fatou', 'especes'], ['judith', 'momo']]
  for (const [id, mode] of dejaPaye) tontine = payer(tontine, 1, id, mode, versCle(debut))
  return tontine
}

// Un carnet vide, pour commencer une vraie tontine.
export function tontineVide(aujourdhui = new Date()) {
  return nouvelleTontine({ nom: 'Ma tontine', montant: 5000, rythme: 'semaine', debut: versCle(aujourdhui), membres: [] })
}
