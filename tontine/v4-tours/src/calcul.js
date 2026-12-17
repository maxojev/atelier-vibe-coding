// Le cœur de la Tontine : les tours, les cotisations et la caisse, sans aucun écran.
// Tontine tournante : à chaque tour, TOUS les membres cotisent le même montant,
// et un membre (le bénéficiaire du tour) reçoit la caisse. Un tour par membre.
// Rien ici ne touche de l'argent : on note seulement ce qui s'est passé.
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
      : { numero, beneficiaireId, date: dateDuTour(tontine.debut, tontine.rythme, numero), paiements: existant?.paiements ?? {}, remisLe: null }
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

export const attenduParTour = (tontine) => tontine.membres.length * tontine.montant

const tour = (tontine, numero) => tontine.tours.find((t) => t.numero === numero)

export function caisseDuTour(tontine, numero) {
  return Object.keys(tour(tontine, numero).paiements).length * tontine.montant
}

// Note la cotisation d'un membre pour un tour (une seule fois par tour).
export function payer(tontine, numero, membreId, mode, le) {
  return {
    ...tontine,
    tours: tontine.tours.map((t) =>
      t.numero !== numero || t.paiements[membreId] ? t : { ...t, paiements: { ...t.paiements, [membreId]: { mode, le } } },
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

export function peutRemettre(tontine, numero) {
  const manque = attenduParTour(tontine) - caisseDuTour(tontine, numero)
  return { possible: manque === 0, manque }
}

// La caisse est remise au bénéficiaire : seulement si tout le monde a cotisé.
export function remettre(tontine, numero, le) {
  const { possible, manque } = peutRemettre(tontine, numero)
  if (!possible) throw new Error(`Impossible de remettre la caisse : il manque ${formatFCFA(manque)}.`)
  return { ...tontine, tours: tontine.tours.map((t) => (t.numero === numero ? { ...t, remisLe: le } : t)) }
}

// Le premier tour dont la caisse n'a pas encore été remise (null quand le cycle est fini).
export function tourEnCours(tontine) {
  return tontine.tours.find((t) => !t.remisLe) ?? null
}

// Les membres qui n'ont pas payé un tour dont la date est passée.
export function retardataires(tontine, numero, aujourdhui) {
  const t = tour(tontine, numero)
  if (aujourdhui <= t.date) return []
  return tontine.membres.filter((m) => !t.paiements[m.id])
}

// Pour chaque membre : ce qu'il a versé et ce qu'il a reçu depuis le début.
export function bilanMembres(tontine) {
  return tontine.membres.map((m) => {
    const verse = tontine.tours.filter((t) => t.paiements[m.id]).length * tontine.montant
    const recu = tontine.tours.filter((t) => t.remisLe && t.beneficiaireId === m.id).length * attenduParTour(tontine)
    return { id: m.id, nom: m.nom, verse, recu }
  })
}

// Après un changement de membres ou de règles : garde l'ordre des bénéficiaires,
// retire ceux qui ont quitté le groupe, ajoute les nouveaux à la fin, recalcule les dates.
export function synchroniser(tontine) {
  const ids = tontine.membres.map((m) => m.id)
  const ordre = tontine.tours.map((t) => t.beneficiaireId).filter((id) => ids.includes(id))
  const nouveaux = ids.filter((id) => !ordre.includes(id))
  const resynchronisee = avecOrdre(tontine, [...ordre, ...nouveaux])
  // Les cotisations des membres partis ne comptent plus dans les tours pas encore remis.
  const tours = resynchronisee.tours.map((t) =>
    t.remisLe ? t : { ...t, paiements: Object.fromEntries(Object.entries(t.paiements).filter(([id]) => ids.includes(id))) },
  )
  return { ...resynchronisee, tours }
}

// Monte ou descend le bénéficiaire d'un tour d'un cran. Les tours déjà remis ne bougent pas.
export function deplacer(tontine, numero, sens) {
  const voisin = sens === 'haut' ? numero - 1 : numero + 1
  const a = tontine.tours.find((t) => t.numero === numero)
  const b = tontine.tours.find((t) => t.numero === voisin)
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

// Un membre qui a déjà reçu la caisse doit encore ses cotisations aux autres : on ne peut pas le retirer.
export function peutRetirer(tontine, membreId) {
  const recu = tontine.tours.find((t) => t.remisLe && t.beneficiaireId === membreId)
  if (!recu) return null
  const membre = tontine.membres.find((m) => m.id === membreId)
  return `${membre.nom} a déjà reçu la caisse au tour ${recu.numero} : ses cotisations restent dues aux autres membres. Impossible de retirer ce membre du groupe.`
}
