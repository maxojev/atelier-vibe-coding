// Un rendez-vous : qui, quel service, quel jour, à quelle heure.

// crypto.randomUUID n'existe pas quand l'appli est ouverte sur le téléphone en http : on fait plus simple.
const nouvelId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7)

export function verifierCoordonnees(nom, telephone) {
  if (!nom.trim()) return 'Indiquez votre nom.'
  const chiffres = telephone.replace(/\D/g, '')
  if (chiffres.length < 8) return 'Le numéro de téléphone semble incomplet.'
  return null
}

export function creerRendezVous({ service, date, heure, nom, telephone }) {
  return {
    id: nouvelId(),
    serviceId: service.id,
    duree: service.duree,
    prix: service.prix,
    date,
    heure,
    nom: nom.trim(),
    telephone: telephone.trim(),
    statut: 'en attente',
  }
}
