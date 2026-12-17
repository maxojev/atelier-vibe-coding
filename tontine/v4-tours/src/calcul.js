// Le cœur de la Tontine : les tours, les cotisations et la caisse, sans aucun écran.
// Tontine tournante : à chaque tour, TOUS les membres cotisent le même montant,
// et un membre (le bénéficiaire du tour) reçoit la caisse. Un tour par membre.
// Rien ici ne touche de l'argent : on note seulement ce qui s'est passé.
// Chaque cotisation garde son montant et chaque remise le montant remis : changer les règles ne réécrit jamais le passé.
import { formatFCFA } from './argent.js'

const deuxChiffres = (n) => String(n).padStart(2, '0')
const versCle = (date) => `${date.getFullYear()}-${deuxChiffres(date.getMonth() + 1)}-${deuxChiffres(date.getDate())}`
const depuisCle = (cle) => {
  const [a, m, j] = cle.split('-').map(Number)
  return new Date(a, m - 1, j)
}

// Date du tour n (le tour 1 a lieu le jour du départ).
export function dateDuTour(debut, rythme, numero) {
  const depart = depuisCle(debut)
  if (rythme === 'semaine') {
    depart.setDate(depart.getDate() + 7 * (numero - 1))
    return versCle(depart)
  }
  // Chaque mois, le même jour ; si le mois est plus court, le dernier jour du mois.
  const mois = depart.getMonth() + (numero - 1)
  const dernierJour = new Date(depart.getFullYear(), mois + 1, 0).getDate()
  return versCle(new Date(depart.getFullYear(), mois, Math.min(depart.getDate(), dernierJour)))
}

// Les membres encore dans le groupe (un membre parti reste connu pour l'historique).
export const membresActifs = (tontine) => tontine.membres.filter((m) => !m.parti)

export function nouvelleTontine({ nom, montant, rythme, debut, membres, ordre }) {
  const tontine = { nom, montant, rythme, debut, membres, tours: [] }
  return avecOrdre(tontine, ordre ?? membres.map((m) => m.id))
}

// (Re)crée les tours à partir d'un ordre de bénéficiaires. Les tours déjà remis ne bougent pas.
export function avecOrdre(tontine, ordre) {
  const tours = ordre.map((beneficiaireId, i) => {
    const numero = i + 1
    const existant = tontine.tours.find((t) => t.numero === numero)
    return existant?.remisLe
      ? existant
      : {
          numero,
          beneficiaireId,
          date: dateDuTour(tontine.debut, tontine.rythme, numero),
          paiements: existant?.paiements ?? {},
          remisLe: null,
          montantRemis: null,
        }
  })
  return { ...tontine, tours }
}

export function tirageAuSort(ids, hasard = Math.random) {
  const ordre = [...ids]
  for (let i = ordre.length - 1; i > 0; i--) {
    const j = Math.floor(hasard() * (i + 1))
    ;[ordre[i], ordre[j]] = [ordre[j], ordre[i]]
  }
  return ordre
}

const tour = (tontine, numero) => tontine.tours.find((t) => t.numero === numero)

// La caisse attendue pour un tour qui reste à remettre, avec les règles actuelles.
export const attenduParTour = (tontine) => membresActifs(tontine).length * tontine.montant

// La caisse attendue pour un tour donné : le montant remis s'il est remis, sinon la caisse actuelle.
export function attenduDuTour(tontine, numero) {
  const t = tour(tontine, numero)
  return t?.remisLe ? t.montantRemis : attenduParTour(tontine)
}

// La caisse d'un tour : la somme des cotisations notées, chacune avec son propre montant.
export function caisseDuTour(tontine, numero) {
  const t = tour(tontine, numero)
  if (!t) return 0
  return Object.values(t.paiements).reduce((somme, p) => somme + (p.montant ?? tontine.montant), 0)
}

// Note la cotisation d'un membre pour un tour (une seule fois, tour pas encore remis, membre du groupe).
export function payer(tontine, numero, membreId, mode, le) {
  const t = tour(tontine, numero)
  const membre = membresActifs(tontine).find((m) => m.id === membreId)
  if (!t || t.remisLe || !membre || t.paiements[membreId]) return tontine
  return {
    ...tontine,
    tours: tontine.tours.map((x) =>
      x === t ? { ...x, paiements: { ...x.paiements, [membreId]: { mode, le, montant: tontine.montant } } } : x,
    ),
  }
}

export function annulerPaiement(tontine, numero, membreId) {
  return {
    ...tontine,
    tours: tontine.tours.map((t) => {
      if (t.numero !== numero || t.remisLe) return t
      const { [membreId]: _retire, ...reste } = t.paiements
      return { ...t, paiements: reste }
    }),
  }
}

// Le premier tour dont la caisse n'a pas encore été remise (null quand le cycle est fini).
export function tourEnCours(tontine) {
  return tontine.tours.find((t) => !t.remisLe) ?? null
}

export function peutRemettre(tontine, numero) {
  const manque = Math.max(0, attenduDuTour(tontine, numero) - caisseDuTour(tontine, numero))
  const enCours = tourEnCours(tontine)?.numero === numero
  return { possible: enCours && manque === 0, manque }
}

// La caisse est remise au bénéficiaire : seulement le tour en cours, et si tout le monde a cotisé.
export function remettre(tontine, numero, le) {
  const t = tour(tontine, numero)
  if (t?.remisLe) throw new Error(`La caisse du tour ${numero} a déjà été remise.`)
  if (tourEnCours(tontine)?.numero !== numero) throw new Error(`Le tour ${numero} n'est pas le tour en cours.`)
  const { manque } = peutRemettre(tontine, numero)
  if (manque > 0) throw new Error(`Impossible de remettre la caisse : il manque ${formatFCFA(manque)}.`)
  const montantRemis = caisseDuTour(tontine, numero)
  return { ...tontine, tours: tontine.tours.map((x) => (x === t ? { ...x, remisLe: le, montantRemis } : x)) }
}

// Les membres du groupe qui n'ont pas payé un tour dont la date est passée.
export function retardataires(tontine, numero, aujourdhui) {
  const t = tour(tontine, numero)
  if (!t || aujourdhui <= t.date) return []
  return membresActifs(tontine).filter((m) => !t.paiements[m.id])
}

// Pour chaque membre (partis compris) : ce qu'il a versé et ce qu'il a reçu depuis le début.
export function bilanMembres(tontine) {
  return tontine.membres.map((m) => {
    const verse = tontine.tours.reduce((somme, t) => somme + (t.paiements[m.id]?.montant ?? (t.paiements[m.id] ? tontine.montant : 0)), 0)
    const recu = tontine.tours.filter((t) => t.remisLe && t.beneficiaireId === m.id).reduce((somme, t) => somme + t.montantRemis, 0)
    return { id: m.id, nom: m.nom, parti: Boolean(m.parti), verse, recu }
  })
}

// Après un changement de membres ou de règles : garde l'ordre des bénéficiaires,
// retire les membres partis des tours non remis, ajoute les nouveaux à la fin, recalcule les dates.
export function synchroniser(tontine) {
  const ids = membresActifs(tontine).map((m) => m.id)
  const ordre = tontine.tours.filter((t) => t.remisLe || ids.includes(t.beneficiaireId)).map((t) => t.beneficiaireId)
  const nouveaux = ids.filter((id) => !ordre.includes(id))
  const resynchronisee = avecOrdre(tontine, [...ordre, ...nouveaux])
  // Les cotisations des membres partis ne comptent plus dans les tours pas encore remis (elles leur sont rendues).
  const tours = resynchronisee.tours.map((t) =>
    t.remisLe ? t : { ...t, paiements: Object.fromEntries(Object.entries(t.paiements).filter(([id]) => ids.includes(id))) },
  )
  return { ...resynchronisee, tours }
}

// Garde-fous avant d'enregistrer de nouvelles règles.
export function verifierChangementRegles(tontine, nouvelles) {
  const enCours = tourEnCours(tontine)
  const dejaNote = enCours && Object.keys(enCours.paiements).length > 0
  if (nouvelles.montant !== tontine.montant && dejaNote) {
    return `Des cotisations sont déjà notées pour ce tour à ${formatFCFA(tontine.montant)} : changez la cotisation au début d'un tour.`
  }
  const dejaRemis = tontine.tours.some((t) => t.remisLe)
  if ((nouvelles.rythme !== tontine.rythme || nouvelles.debut !== tontine.debut) && dejaRemis) {
    return 'Des caisses ont déjà été remises : on ne peut plus changer le rythme ni la date de départ de ce cycle.'
  }
  return null
}

// Monte ou descend le bénéficiaire d'un tour d'un cran. Les tours déjà remis ne bougent pas.
export function deplacer(tontine, numero, sens) {
  const voisin = sens === 'haut' ? numero - 1 : numero + 1
  const a = tour(tontine, numero)
  const b = tour(tontine, voisin)
  if (!a || !b || a.remisLe || b.remisLe) return tontine
  const ordre = tontine.tours.map((t) => (t === a ? b.beneficiaireId : t === b ? a.beneficiaireId : t.beneficiaireId))
  return avecOrdre(tontine, ordre)
}

// Tire au sort l'ordre des tours pas encore remis.
export function tirerOrdreRestant(tontine, hasard = Math.random) {
  const remis = tontine.tours.filter((t) => t.remisLe).map((t) => t.beneficiaireId)
  const restants = tontine.tours.filter((t) => !t.remisLe).map((t) => t.beneficiaireId)
  return avecOrdre(tontine, [...remis, ...tirageAuSort(restants, hasard)])
}

// Qui peut quitter le groupe : pas celui qui a déjà reçu la caisse (ses cotisations restent dues),
// ni le bénéficiaire du tour en cours une fois des cotisations notées pour lui.
export function peutRetirer(tontine, membreId) {
  const membre = tontine.membres.find((m) => m.id === membreId)
  const recu = tontine.tours.find((t) => t.remisLe && t.beneficiaireId === membreId)
  if (recu) {
    return `${membre.nom} a déjà reçu la caisse au tour ${recu.numero} : ses cotisations restent dues aux autres membres. Impossible de retirer ce membre du groupe.`
  }
  const enCours = tourEnCours(tontine)
  if (enCours?.beneficiaireId === membreId && Object.keys(enCours.paiements).length > 0) {
    return `${membre.nom} doit recevoir la caisse de ce tour et des cotisations sont déjà notées : terminez d'abord ce tour, ou changez l'ordre dans l'onglet Ordre.`
  }
  return null
}

// Un nouveau membre ne peut entrer qu'avant la première remise : sinon il recevrait une caisse
// complète sans avoir cotisé aux tours précédents.
export function peutAjouter(tontine) {
  const remis = tontine.tours.filter((t) => t.remisLe).length
  if (remis === 0) return null
  return `Le cycle a commencé (${remis} caisse${remis > 1 ? 's' : ''} remise${remis > 1 ? 's' : ''}) : un nouveau membre entrera au prochain cycle.`
}

// Un nouveau cycle : les mêmes membres, dans le même ordre, à partir de la période qui suit le dernier tour.
// Le cycle terminé est gardé dans `cycles` pour l'historique.
export function nouveauCycle(tontine) {
  const ordre = tontine.tours.map((t) => t.beneficiaireId).filter((id) => membresActifs(tontine).some((m) => m.id === id))
  const debut = dateDuTour(tontine.debut, tontine.rythme, tontine.tours.length + 1)
  const archive = { debut: tontine.debut, montant: tontine.montant, tours: tontine.tours }
  const suivant = nouvelleTontine({ ...tontine, debut, membres: membresActifs(tontine), ordre })
  return { ...suivant, cycles: [...(tontine.cycles ?? []), archive] }
}
