import { test } from 'node:test'
import assert from 'node:assert/strict'
import { verifierMembre, ajouterMembre, modifierMembre, retirerMembre, verifierRegles } from './membres.js'

const groupe = { nom: 'Test', montant: 5000, rythme: 'semaine', debut: '2027-01-04', membres: [{ id: 'afiwa', nom: 'Afiwa', telephone: '+229 01 97 11 22 33' }] }

test('verifierMembre : nom obligatoire, numéro selon le pays, pas de doublon', () => {
  assert.equal(verifierMembre(groupe, { nom: ' ', telephone: '+229 01 97 00 00 00' }), 'Indiquez le nom du membre.')
  assert.equal(verifierMembre(groupe, { nom: 'Bella', telephone: '+228 90 12' }), 'Un numéro au Togo compte 8 chiffres (ex. 90 12 34 56).')
  assert.equal(verifierMembre(groupe, { nom: 'Bella', telephone: '+229 01 97 11 22 33' }), 'Ce numéro est déjà celui de Afiwa.')
  assert.equal(verifierMembre(groupe, { nom: 'Bella', telephone: '+228 90 12 34 56' }), null)
})

test('ajouterMembre donne un identifiant et nettoie le nom', () => {
  const apres = ajouterMembre(groupe, { nom: '  Bella Houngbo ', telephone: '+228 90 12 34 56' })
  assert.equal(apres.membres.length, 2)
  assert.equal(apres.membres[1].nom, 'Bella Houngbo')
  assert.ok(apres.membres[1].id)
  assert.equal(groupe.membres.length, 1)
})

test('modifierMembre et retirerMembre ne touchent que le bon membre', () => {
  let t = ajouterMembre(groupe, { nom: 'Bella', telephone: '+228 90 12 34 56' })
  const bella = t.membres[1].id
  t = modifierMembre(t, bella, { nom: 'Bella H.', telephone: '+228 90 12 34 57' })
  assert.equal(t.membres[1].nom, 'Bella H.')
  assert.equal(t.membres[0].nom, 'Afiwa')
  t = retirerMembre(t, 'afiwa')
  assert.deepEqual(t.membres.filter((m) => !m.parti).map((m) => m.nom), ['Bella H.'])
  assert.equal(t.membres.find((m) => m.id === 'afiwa').parti, true, 'reste dans l’historique')
})

test('un membre peut garder son propre numéro en le modifiant', () => {
  assert.equal(verifierMembre(groupe, { nom: 'Afiwa M.', telephone: '+229 01 97 11 22 33' }, 'afiwa'), null)
})

test('verifierRegles : montant entier positif, nom, date', () => {
  assert.equal(verifierRegles({ nom: '', montant: 5000, debut: '2027-01-04' }), 'Donnez un nom à la tontine.')
  assert.equal(verifierRegles({ nom: 'T', montant: 0, debut: '2027-01-04' }), 'La cotisation doit être un montant en FCFA supérieur à 0.')
  assert.equal(verifierRegles({ nom: 'T', montant: 2500.5, debut: '2027-01-04' }), 'La cotisation doit être un montant en FCFA supérieur à 0.')
  assert.equal(verifierRegles({ nom: 'T', montant: 2500, debut: '' }), 'Choisissez la date du premier tour.')
  assert.equal(verifierRegles({ nom: 'T', montant: 2500, debut: '2027-01-04' }), null)
})

test('le numéro d’un membre parti peut être repris', () => {
  const t = retirerMembre(groupe, 'afiwa')
  assert.equal(verifierMembre(t, { nom: 'Kossiwa', telephone: '+229 01 97 11 22 33' }), null)
})
