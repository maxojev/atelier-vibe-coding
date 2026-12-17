// Les messages WhatsApp préparés pour le client et pour le salon.
import { formatJour } from './creneaux.js'
import { formatFCFA } from './argent.js'

const quand = (rdv) => `le ${formatJour(rdv.date)} à ${rdv.heure.replace(':', 'h')}`

export function messageAuSalon(rdv, serviceNom) {
  return `Bonjour, c'est ${rdv.nom}. J'ai réservé ${serviceNom} ${quand(rdv)}.`
}

export function messageRappel(rdv, serviceNom, nomSalon) {
  const acompte = rdv.paiement ? ` Acompte reçu : ${formatFCFA(rdv.paiement.montant)}.` : ''
  return `Bonjour ${rdv.nom}, le ${nomSalon} vous rappelle votre rendez-vous ${serviceNom} ${quand(rdv)}.${acompte} À bientôt !`
}
