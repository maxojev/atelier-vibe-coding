// Les messages WhatsApp préparés pour le client et pour le salon.
import { formatJour } from './creneaux.js'
import { formatFCFA } from './argent.js'

const quand = (rdv) => `le ${formatJour(rdv.date)} à ${rdv.heure.replace(':', 'h')}`

export function messageAuSalon(rdv, serviceNom) {
  return `Bonjour, c'est ${rdv.nom}. J'ai demandé un rendez-vous pour ${serviceNom} ${quand(rdv)}.`
}

export function messageRappel(rdv, serviceNom, nomSalon) {
  const acompte = rdv.paiement ? ` Acompte reçu : ${formatFCFA(rdv.paiement.montant)}.` : ''
  return `Bonjour ${rdv.nom}, le ${nomSalon} vous rappelle votre rendez-vous ${serviceNom} ${quand(rdv)}.${acompte} À bientôt !`
}

export function messageDemandeAcompte(rdv, serviceNom, nomSalon, montant) {
  return `Bonjour ${rdv.nom}, le ${nomSalon} a validé votre demande : ${serviceNom} ${quand(rdv)}. Pour bloquer votre place, payez l'acompte de ${formatFCFA(montant)} dans l'appli, rubrique « Mes prochains rendez-vous ».`
}
