// Les messages WhatsApp préparés par le carnet. Règle de l'angle : un rappel est privé,
// et le point partagé au groupe ne nomme jamais ceux qui n'ont pas encore payé.
import { formatFCFA } from './argent.js'
import { formatJour } from './dates.js'
import { attenduParTour, caisseDuTour } from './calcul.js'

const nomDe = (tontine, id) => tontine.membres.find((m) => m.id === id)?.nom

export function messageRappel(tontine, tour, membre) {
  return (
    `Bonjour ${membre.nom}, petit rappel amical de la ${tontine.nom} : ` +
    `votre cotisation de ${formatFCFA(tontine.montant)} pour le tour ${tour.numero} du ${formatJour(tour.date)} ` +
    `n'est pas encore notée dans le carnet. Ce tour, la caisse revient à ${nomDe(tontine, tour.beneficiaireId)}. ` +
    `Si vous avez déjà payé, dites-le-moi et je corrige. Merci !`
  )
}

export function messageRecap(tontine, tour) {
  const payeurs = tontine.membres.filter((m) => tour.paiements[m.id]).map((m) => m.nom)
  const manquants = tontine.membres.length - payeurs.length
  const lignes = [`${tontine.nom}, tour ${tour.numero} du ${formatJour(tour.date)}`]

  if (tour.remisLe) {
    lignes.push(`Caisse de ${formatFCFA(attenduParTour(tontine))} remise à ${nomDe(tontine, tour.beneficiaireId)} le ${formatJour(tour.remisLe)}.`)
  } else {
    lignes.push(`Caisse : ${formatFCFA(caisseDuTour(tontine, tour.numero))} sur ${formatFCFA(attenduParTour(tontine))}, pour ${nomDe(tontine, tour.beneficiaireId)}.`)
  }
  lignes.push(`Ont cotisé (${payeurs.length} sur ${tontine.membres.length}) : ${payeurs.join(', ') || 'personne pour le moment'}.`)
  if (manquants > 0) lignes.push(`${manquants} cotisation${manquants > 1 ? 's' : ''} attendue${manquants > 1 ? 's' : ''}.`)

  const suivant = tontine.tours.find((t) => t.numero === tour.numero + 1)
  if (tour.remisLe && suivant) lignes.push(`Prochain tour : ${formatJour(suivant.date)}, pour ${nomDe(tontine, suivant.beneficiaireId)}.`)
  lignes.push('(Point préparé avec le carnet de la trésorière. Le carnet ne touche pas l’argent.)')
  return lignes.join('\n')
}
