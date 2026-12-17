import { exemplesRendezVous } from './donnees.js'

// Garde les données dans le navigateur (localStorage).
// Si le navigateur refuse ou si les données sont abîmées, on repart des valeurs par défaut.

export const CLE_STOCKAGE = 'coiffeur-etape-3'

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
    // Stockage indisponible (navigation privée, mémoire pleine) : l'appli continue sans sauvegarder.
  }
}

// Les rendez-vous enregistrés. Au premier lancement, on part des exemples.
export function lireRendezVous() {
  const donnees = lire(CLE_STOCKAGE, null)
  return Array.isArray(donnees?.rendezVous) ? donnees.rendezVous : exemplesRendezVous()
}

export function ecrireRendezVous(rendezVous) {
  ecrire(CLE_STOCKAGE, { rendezVous })
}
