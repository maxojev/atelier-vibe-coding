// Une tontine d'exemple : 10 commerçantes d'un marché de Cotonou, 5 000 FCFA chaque semaine.
import { nouvelleTontine, payer, remettre } from './calcul.js'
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

// Deux tours déjà remis ; le 3e a eu lieu il y a deux jours et 6 membres sur 10 ont cotisé.
export function tontineExemple(aujourdhui = new Date()) {
  const ilYa = (jours) => {
    const date = new Date(aujourdhui)
    date.setDate(date.getDate() - jours)
    return versCle(date)
  }
  const ordre = ['grace', 'afiwa', 'esther', 'dede', 'judith', 'bella', 'irene', 'cecile', 'honorine', 'fatou']
  let tontine = nouvelleTontine({ ...exemple, debut: ilYa(16), ordre })
  const modes = ['especes', 'momo']
  for (const numero of [1, 2]) {
    tontine.membres.forEach((m, i) => (tontine = payer(tontine, numero, m.id, modes[i % 2], tontine.tours[numero - 1].date)))
    tontine = remettre(tontine, numero, tontine.tours[numero - 1].date)
  }
  for (const [id, mode] of [['afiwa', 'especes'], ['bella', 'momo'], ['cecile', 'especes'], ['esther', 'momo'], ['fatou', 'especes'], ['judith', 'momo']]) {
    tontine = payer(tontine, 3, id, mode, ilYa(2))
  }
  return tontine
}

// Un carnet vide, pour commencer une vraie tontine.
export function tontineVide(aujourdhui = new Date()) {
  return nouvelleTontine({ nom: 'Ma tontine', montant: 5000, rythme: 'semaine', debut: versCle(aujourdhui), membres: [] })
}
