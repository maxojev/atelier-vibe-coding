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

// Jours où le salon est exceptionnellement fermé (en plus du dimanche).
export function exemplesFermetures(aujourdhui = new Date()) {
  const troisieme = joursOuverts(aujourdhui, 3)[2]
  return [{ date: troisieme, motif: "Fermeture exceptionnelle : formation de l'équipe" }]
}

// Rendez-vous déjà pris par d'autres clientes, pour que l'agenda et les disponibilités soient réalistes.
export function exemplesRendezVous(aujourdhui = new Date()) {
  const [jour1, jour2, , jour4] = joursOuverts(aujourdhui, 4)
  const acompte = (montant) => ({ operateur: 'MTN MoMo', montant, reference: 'SIM-EXEMPLE', payeLe: null })
  const rdv = (id, serviceId, date, heure, nom, telephone, statut, paiement) => {
    const service = services.find((s) => s.id === serviceId)
    return { id, serviceId, duree: service.duree, prix: service.prix, date, heure, nom, telephone, statut, paiement }
  }
  return [
    rdv('exemple-1', 'tresses-simples', jour1, '09:00', 'Afiwa Mensah', '01 97 11 22 33', 'réservé', acompte(1500)),
    rdv('exemple-2', 'tresses-collees', jour1, '11:30', 'Grâce Houngbo', '01 61 40 52 18', 'réservé', acompte(1500)),
    rdv('exemple-3', 'nattes-meches', jour1, '14:00', 'Rachida Bello', '01 95 22 10 33', 'validé'),
    rdv('exemple-4', 'coupe-homme', jour1, '17:30', 'Koffi Agbodjan', '01 66 45 78 90', 'en attente'),
    rdv('exemple-5', 'coiffure-ceremonie', jour2, '08:00', 'Nadège Akakpo', '01 90 08 77 41', 'réservé', acompte(4500)),
    rdv('exemple-6', 'defrisage', jour2, '13:00', 'Sika Adjovi', '01 52 33 19 64', 'en attente'),
    rdv('exemple-7', 'tresses-simples', jour4, '10:00', 'Mariam Soulé', '01 67 54 02 88', 'validé'),
  ]
}
