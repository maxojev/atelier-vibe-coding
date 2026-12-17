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

export function rendezVousDuJour(liste, date) {
  return liste.filter((r) => r.date === date).sort((a, b) => a.heure.localeCompare(b.heure))
}

export function changerStatut(liste, id, statut) {
  return liste.map((r) => (r.id === id ? { ...r, statut } : r))
}

export function modifierRendezVous(liste, id, changements) {
  return liste.map((r) => (r.id === id ? { ...r, ...changements } : r))
}

// Les rendez-vous à venir d'un client, reconnus par les 8 derniers chiffres de son téléphone.
export function mesRendezVous(liste, telephone, aujourdhui) {
  const fin = (t) => t.replace(/\D/g, '').slice(-8)
  return liste
    .filter((r) => fin(r.telephone) === fin(telephone) && r.date >= aujourdhui && r.statut !== 'annulé')
    .sort((a, b) => (a.date + a.heure).localeCompare(b.date + b.heure))
}

export function resumeDuJour(duJour) {
  const actifs = duJour.filter((r) => r.statut !== 'annulé')
  return {
    nombre: actifs.length,
    total: actifs.reduce((somme, r) => somme + r.prix, 0),
    acomptes: actifs.reduce((somme, r) => somme + (r.paiement?.montant ?? 0), 0),
  }
}

// Le parcours d'un rendez-vous : la cliente demande, le salon valide, la cliente paie l'acompte.
const LIBELLES = {
  'en attente': 'En attente du salon',
  'validé': 'Acompte à payer',
  'réservé': 'Réservé',
  'annulé': 'Annulé',
}

export function libelleStatut(statut) {
  return LIBELLES[statut] ?? statut
}
