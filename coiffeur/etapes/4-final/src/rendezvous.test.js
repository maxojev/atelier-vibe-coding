import { test } from 'node:test'
import assert from 'node:assert/strict'
import { verifierCoordonnees, creerRendezVous, rendezVousDuJour, changerStatut, modifierRendezVous, mesRendezVous, resumeDuJour, libelleStatut } from './rendezvous.js'

test('verifierCoordonnees demande un nom et un numéro valable', () => {
  assert.equal(verifierCoordonnees('', '0197000000'), 'Indiquez votre nom.')
  assert.equal(verifierCoordonnees('Afi', '+229 12 34'), 'Un numéro au Bénin compte 10 chiffres (ex. 01 97 12 34 56).')
  assert.equal(verifierCoordonnees('Afi', '+229 01 97 00 00 00'), null)
})

test('creerRendezVous garde le service, la durée et le prix', () => {
  const service = { id: 'defrisage', nom: 'Défrisage', duree: 60, prix: 3500 }
  const rdv = creerRendezVous({ service, date: '2027-01-05', heure: '10:00', nom: ' Afi ', telephone: '0197000000' })
  assert.equal(rdv.serviceId, 'defrisage')
  assert.equal(rdv.duree, 60)
  assert.equal(rdv.prix, 3500)
  assert.equal(rdv.nom, 'Afi')
  assert.equal(rdv.statut, 'en attente')
  assert.ok(rdv.id)
})

test('rendezVousDuJour trie par heure, changerStatut ne touche que le bon', () => {
  const liste = [
    { id: 'a', date: '2027-01-05', heure: '14:00', statut: 'en attente' },
    { id: 'b', date: '2027-01-05', heure: '09:00', statut: 'en attente' },
    { id: 'c', date: '2027-01-06', heure: '08:00', statut: 'en attente' },
  ]
  assert.deepEqual(rendezVousDuJour(liste, '2027-01-05').map((r) => r.id), ['b', 'a'])
  const apres = changerStatut(liste, 'a', 'confirmé')
  assert.equal(apres.find((r) => r.id === 'a').statut, 'confirmé')
  assert.equal(apres.find((r) => r.id === 'b').statut, 'en attente')
  assert.equal(liste[0].statut, 'en attente')
})

test('modifierRendezVous ajoute des informations à un seul rendez-vous', () => {
  const liste = [{ id: 'a', statut: 'en attente' }, { id: 'b', statut: 'en attente' }]
  const apres = modifierRendezVous(liste, 'b', { paiement: { montant: 500 } })
  assert.equal(apres[1].paiement.montant, 500)
  assert.equal(apres[1].statut, 'en attente')
  assert.equal(apres[0].paiement, undefined)
})

test('mesRendezVous : mêmes chiffres de téléphone, à venir, non annulés', () => {
  const liste = [
    { id: 'a', telephone: '01 97 12 34 56', date: '2027-01-05', heure: '10:00', statut: 'en attente' },
    { id: 'b', telephone: '0197123456', date: '2027-01-03', heure: '10:00', statut: 'confirmé' },
    { id: 'c', telephone: '01 97 12 34 56', date: '2027-01-06', heure: '09:00', statut: 'annulé' },
    { id: 'd', telephone: '01 66 00 00 00', date: '2027-01-05', heure: '11:00', statut: 'en attente' },
    { id: 'e', telephone: '+229 0197123456', date: '2027-01-04', heure: '16:00', statut: 'confirmé' },
  ]
  assert.deepEqual(mesRendezVous(liste, '01 97 12 34 56', '2027-01-04').map((r) => r.id), ['e', 'a'])
})

test('resumeDuJour compte les rendez-vous non annulés', () => {
  const duJour = [
    { prix: 5000, statut: 'confirmé', paiement: { montant: 1500 } },
    { prix: 1500, statut: 'en attente' },
    { prix: 10000, statut: 'annulé', paiement: { montant: 3000 } },
  ]
  assert.deepEqual(resumeDuJour(duJour), { nombre: 2, total: 6500, acomptes: 1500 })
})

test('libelleStatut traduit chaque étape du rendez-vous', () => {
  assert.equal(libelleStatut('en attente'), 'En attente du salon')
  assert.equal(libelleStatut('validé'), 'Acompte à payer')
  assert.equal(libelleStatut('réservé'), 'Réservé')
  assert.equal(libelleStatut('annulé'), 'Annulé')
})
