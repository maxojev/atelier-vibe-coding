import { joursOuverts } from './creneaux.js'

// Données d'exemple. Chaque groupe les adapte à son angle : salon de quartier, coiffeuse à domicile, mariages…

export const salon = {
  nom: 'Salon Belle Tresse',
  quartier: 'Cadjèhoun',
  ville: 'Cotonou',
  telephone: '+229 01 97 00 00 00',
  horaires: 'Du lundi au samedi, de 8h à 19h',
}

// duree en minutes, prix en FCFA
export const services = [
  { id: 'tresses-simples', nom: 'Tresses simples', duree: 120, prix: 5000 },
  { id: 'tresses-collees', nom: 'Tresses collées', duree: 90, prix: 4000 },
  { id: 'nattes-meches', nom: 'Nattes avec mèches', duree: 180, prix: 10000 },
  { id: 'defrisage', nom: 'Défrisage', duree: 60, prix: 3500 },
  { id: 'coupe-homme', nom: 'Coupe homme', duree: 30, prix: 1500 },
  { id: 'coiffure-ceremonie', nom: 'Coiffure de cérémonie', duree: 150, prix: 15000 },
]

// Quelques rendez-vous déjà pris, pour que l'agenda ne soit pas vide au premier lancement.
export function exemplesRendezVous(aujourdhui = new Date()) {
  const [jour1, jour2] = joursOuverts(aujourdhui, 2)
  return [
    { id: 'exemple-1', serviceId: 'tresses-simples', duree: 120, prix: 5000, date: jour1, heure: '09:00', nom: 'Afi Mensah', telephone: '01 97 12 34 56', statut: 'réservé', paiement: { operateur: 'MTN MoMo', montant: 1500, reference: 'SIM-EXEMPLE', payeLe: null } },
    { id: 'exemple-2', serviceId: 'coupe-homme', duree: 30, prix: 1500, date: jour1, heure: '15:30', nom: 'Koffi Agbodjan', telephone: '01 66 45 78 90', statut: 'en attente' },
    { id: 'exemple-3', serviceId: 'nattes-meches', duree: 180, prix: 10000, date: jour2, heure: '10:00', nom: 'Rachida Bello', telephone: '01 95 22 10 33', statut: 'validé' },
  ]
}
