// Les messages WhatsApp préparés par le carnet. Règle de l'angle : un rappel est privé,
// et le point partagé au groupe ne nomme personne : nommer ceux qui ont payé
// laisserait deviner, par élimination, ceux qui n'ont pas encore payé.
import { formatFCFA } from './argent.js'
import { formatJour } from './dates.js'
import { attenduDuTour, caisseDuTour, membresActifs } from './calcul.js'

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
  const lignes = [`${tontine.nom}, tour ${tour.numero} du ${formatJour(tour.date)}`]

  if (tour.remisLe) {
    const cotisants = Object.keys(tour.paiements).length
    lignes.push(`Caisse de ${formatFCFA(tour.montantRemis)} remise à ${nomDe(tontine, tour.beneficiaireId)} le ${formatJour(tour.remisLe)}.`)
    lignes.push(`Les ${cotisants} membres ont cotisé. Merci à toutes et à tous.`)
    const suivant = tontine.tours.find((t) => t.numero === tour.numero + 1)
    if (suivant) lignes.push(`Prochain tour : ${formatJour(suivant.date)}, pour ${nomDe(tontine, suivant.beneficiaireId)}.`)
  } else {
    const notees = Object.keys(tour.paiements).length
    lignes.push(`Caisse : ${formatFCFA(caisseDuTour(tontine, tour.numero))} sur ${formatFCFA(attenduDuTour(tontine, tour.numero))}, pour ${nomDe(tontine, tour.beneficiaireId)}.`)
    lignes.push(`Cotisations notées : ${notees} sur ${membresActifs(tontine).length}.`)
  }
  lignes.push('(Point préparé avec le carnet de la trésorière. Le carnet ne touche pas l’argent.)')
  return lignes.join('\n')
}
