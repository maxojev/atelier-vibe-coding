// Jours et heures de rendez-vous. Les dates sont gardées sous la forme "2027-01-05", les heures "08:30".

const JOURS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi']
const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre']

const deuxChiffres = (n) => String(n).padStart(2, '0')

export function versCle(date) {
  return `${date.getFullYear()}-${deuxChiffres(date.getMonth() + 1)}-${deuxChiffres(date.getDate())}`
}

function depuisCle(cle) {
  const [annee, mois, jour] = cle.split('-').map(Number)
  return new Date(annee, mois - 1, jour)
}

// Les prochains jours d'ouverture, aujourd'hui compris. Le salon est fermé le dimanche.
export function joursOuverts(depuis = new Date(), nombre = 7) {
  const jours = []
  const jour = new Date(depuis.getFullYear(), depuis.getMonth(), depuis.getDate())
  while (jours.length < nombre) {
    if (jour.getDay() !== 0) jours.push(versCle(jour))
    jour.setDate(jour.getDate() + 1)
  }
  return jours
}

export const enMinutes = (heure) => {
  const [h, m] = heure.split(':').map(Number)
  return h * 60 + m
}
export const enHeure = (minutes) => `${deuxChiffres(Math.floor(minutes / 60))}:${deuxChiffres(minutes % 60)}`

// Toutes les heures de début possibles pour un service d'une durée donnée (en minutes).
export function creneauxDuJour(duree, { ouverture = '08:00', fermeture = '19:00', pas = 30 } = {}) {
  const creneaux = []
  for (let debut = enMinutes(ouverture); debut + duree <= enMinutes(fermeture); debut += pas) {
    creneaux.push(enHeure(debut))
  }
  return creneaux
}

export function formatJour(cle) {
  const date = depuisCle(cle)
  return `${JOURS[date.getDay()]} ${date.getDate()} ${MOIS[date.getMonth()]}`
}

// Les heures encore libres ce jour-là : on retire celles qui chevauchent un rendez-vous non annulé,
// et, pour aujourd'hui, celles qui sont déjà passées. Le salon n'a qu'un poste de coiffure.
export function creneauxLibres(date, duree, rendezVous, maintenant = new Date()) {
  const pris = rendezVous.filter((r) => r.date === date && r.statut !== 'annulé')
  const minimum = date === versCle(maintenant) ? maintenant.getHours() * 60 + maintenant.getMinutes() : 0

  return creneauxDuJour(duree).filter((heure) => {
    const debut = enMinutes(heure)
    if (debut < minimum) return false
    return pris.every((r) => debut + duree <= enMinutes(r.heure) || debut >= enMinutes(r.heure) + r.duree)
  })
}
