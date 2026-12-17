// Les membres et les règles du groupe.
import { verifierTelephone } from './telephone.js'

// crypto.randomUUID n'existe pas quand l'appli est ouverte sur le téléphone en http : on fait plus simple.
const nouvelId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7)
const chiffres = (telephone) => telephone.replace(/\D/g, '')

// `idModifie` : le membre qu'on est en train de modifier (il peut garder son propre numéro).
export function verifierMembre(tontine, { nom, telephone }, idModifie = null) {
  if (!nom.trim()) return 'Indiquez le nom du membre.'
  const probleme = verifierTelephone(telephone)
  if (probleme) return probleme
  const doublon = tontine.membres.find((m) => !m.parti && m.id !== idModifie && chiffres(m.telephone) === chiffres(telephone))
  if (doublon) return `Ce numéro est déjà celui de ${doublon.nom}.`
  return null
}

export function ajouterMembre(tontine, { nom, telephone }) {
  return { ...tontine, membres: [...tontine.membres, { id: nouvelId(), nom: nom.trim(), telephone: telephone.trim() }] }
}

export function modifierMembre(tontine, id, { nom, telephone }) {
  return { ...tontine, membres: tontine.membres.map((m) => (m.id === id ? { ...m, nom: nom.trim(), telephone: telephone.trim() } : m)) }
}

// Un membre qui quitte le groupe reste dans l'historique (ce qu'il a versé), marqué « parti ».
export function retirerMembre(tontine, id) {
  return { ...tontine, membres: tontine.membres.map((m) => (m.id === id ? { ...m, parti: true } : m)) }
}

export function verifierRegles({ nom, montant, debut }) {
  if (!nom.trim()) return 'Donnez un nom à la tontine.'
  if (!Number.isInteger(montant) || montant <= 0) return 'La cotisation doit être un montant en FCFA supérieur à 0.'
  if (!debut) return 'Choisissez la date du premier tour.'
  return null
}
