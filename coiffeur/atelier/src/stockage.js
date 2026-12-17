// Garde les données dans le navigateur (localStorage).
// Si le navigateur refuse ou si les données sont abîmées, on repart des valeurs par défaut.

export const CLE_STOCKAGE = 'coiffeur-atelier'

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
