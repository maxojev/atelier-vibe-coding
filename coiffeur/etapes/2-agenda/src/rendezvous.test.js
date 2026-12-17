import { test } from 'node:test'
import assert from 'node:assert/strict'
import { verifierCoordonnees, creerRendezVous, rendezVousDuJour, changerStatut } from './rendezvous.js'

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
