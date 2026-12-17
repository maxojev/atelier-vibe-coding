// Garde la tontine dans le navigateur du téléphone (localStorage). Rien ne part sur Internet.
import { tontineExemple, tontineVide } from './donnees.js'
import { synchroniser } from './calcul.js'

export const CLE_STOCKAGE = 'tontine-v5'

export function lire(cle, defaut) {
  try {
    const texte = localStorage.getItem(cle)
    return texte === null ? defaut : JSON.parse(texte)
  } catch {
    return defaut
  }
}

// Renvoie false si la sauvegarde a échoué (stockage plein, navigation privée…), pour pouvoir prévenir.
export function ecrire(cle, valeur) {
  try {
    localStorage.setItem(cle, JSON.stringify(valeur))
    return true
  } catch {
    return false
  }
}

// Des données abîmées ne doivent jamais bloquer l'appli : on les met de côté et on repart de l'exemple.
export function estUneTontine(t) {
  return (
    t !== null &&
    typeof t === 'object' &&
    typeof t.nom === 'string' &&
    Number.isInteger(t.montant) &&
    ['semaine', 'mois'].includes(t.rythme) &&
    /^\d{4}-\d{2}-\d{2}$/.test(t.debut) &&
    Array.isArray(t.membres) &&
    t.membres.every((m) => m && typeof m.id === 'string' && typeof m.nom === 'string') &&
    (t.tours === undefined || (Array.isArray(t.tours) && t.tours.every((tour) => tour && typeof tour.paiements === 'object')))
  )
}

export function lireTontine() {
  const tontine = lire(CLE_STOCKAGE, null)
  if (tontine === null) return tontineExemple()
  if (!estUneTontine(tontine)) {
    ecrire(`${CLE_STOCKAGE}-abimee`, tontine)
    return tontineExemple()
  }
  return tontine.tours ? tontine : synchroniser({ ...tontine, tours: [] })
}

export function ecrireTontine(tontine) {
  return ecrire(CLE_STOCKAGE, tontine)
}

export function reinitialiser() {
  const exemple = tontineExemple()
  ecrire(CLE_STOCKAGE, exemple)
  return exemple
}

export function commencerVide() {
  const vide = tontineVide()
  ecrire(CLE_STOCKAGE, vide)
  return vide
}
