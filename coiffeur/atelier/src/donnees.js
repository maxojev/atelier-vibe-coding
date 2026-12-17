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
