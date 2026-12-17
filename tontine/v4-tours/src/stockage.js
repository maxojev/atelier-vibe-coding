// Garde la tontine dans le navigateur du téléphone (localStorage). Rien ne part sur Internet.
import { tontineExemple } from './donnees.js'
import { synchroniser } from './calcul.js'

export const CLE_STOCKAGE = 'tontine-v4'

export function lire(cle, defaut) {
  try {
    const texte = localStorage.getItem(cle)
    return texte === null ? defaut : JSON.parse(texte)
  } catch {
    return defaut
  }
}

export function ecrire(cle, valeur) {
  try {
    localStorage.setItem(cle, JSON.stringify(valeur))
  } catch {
    // Stockage indisponible : l'appli continue sans sauvegarder.
  }
}

export function lireTontine() {
  const tontine = lire(CLE_STOCKAGE, null)
  if (!tontine?.membres) return tontineExemple()
  return tontine.tours ? tontine : synchroniser({ ...tontine, tours: [] })
}

export function ecrireTontine(tontine) {
  ecrire(CLE_STOCKAGE, tontine)
}

export function reinitialiser() {
  const exemple = tontineExemple()
  ecrire(CLE_STOCKAGE, exemple)
  return exemple
}
