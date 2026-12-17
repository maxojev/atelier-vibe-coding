// Dates gardées sous la forme "2027-01-04", affichées en toutes lettres.

const JOURS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi']
const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre']

const deuxChiffres = (n) => String(n).padStart(2, '0')

export function versCle(date) {
  return `${date.getFullYear()}-${deuxChiffres(date.getMonth() + 1)}-${deuxChiffres(date.getDate())}`
}

export function depuisCle(cle) {
  const [annee, mois, jour] = cle.split('-').map(Number)
  return new Date(annee, mois - 1, jour)
}

export function formatJour(cle) {
  const date = depuisCle(cle)
  return `${JOURS[date.getDay()]} ${date.getDate()} ${MOIS[date.getMonth()]}`
}

const MOIS_COURTS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.']

// Date courte avec l'année, pour les listes : "5 janv. 2027"
export function formatDateCourte(cle) {
  const date = depuisCle(cle)
  return `${date.getDate()} ${MOIS_COURTS[date.getMonth()]} ${date.getFullYear()}`
}
