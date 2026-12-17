import { exemplesRendezVous, salon } from './donnees.js'

// Garde les données dans le navigateur (localStorage).
// Si le navigateur refuse ou si les données sont abîmées, on repart des valeurs par défaut.

export const CLE_STOCKAGE = 'coiffeur-etape-4'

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
  ecrire(CLE_STOCKAGE, { ...lire(CLE_STOCKAGE, {}), rendezVous })
}

// Le téléphone du client sur cet appareil, pour retrouver « Mes rendez-vous ».
export function lireMonTelephone() {
  return lire(CLE_STOCKAGE, {})?.monTelephone ?? null
}

export function ecrireMonTelephone(monTelephone) {
  ecrire(CLE_STOCKAGE, { ...lire(CLE_STOCKAGE, {}), monTelephone })
}

// Efface les rendez-vous et repart des exemples ; garde les réglages de l'appareil (numéro du salon, téléphone de la cliente).
export function reinitialiser() {
  const { numeroSalon, monTelephone } = lire(CLE_STOCKAGE, {}) ?? {}
  ecrire(CLE_STOCKAGE, { rendezVous: exemplesRendezVous(), numeroSalon, monTelephone })
}

// Le numéro WhatsApp du salon. Par défaut celui des données d'exemple ;
// pour un test réel, mettez un vrai numéro dans l'onglet Agenda.
export function lireNumeroSalon() {
  return lire(CLE_STOCKAGE, {})?.numeroSalon ?? salon.telephone
}

export function ecrireNumeroSalon(numeroSalon) {
  ecrire(CLE_STOCKAGE, { ...lire(CLE_STOCKAGE, {}), numeroSalon })
}
