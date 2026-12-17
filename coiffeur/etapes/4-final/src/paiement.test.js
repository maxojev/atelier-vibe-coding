import { test } from 'node:test'
import assert from 'node:assert/strict'
import { montantAcompte, simulerPaiement } from './paiement.js'
import { versInternational, lienWhatsApp } from './whatsapp.js'

test("montantAcompte : 30 % du prix, arrondi aux 500 FCFA au-dessus", () => {
  assert.equal(montantAcompte(5000), 1500)
  assert.equal(montantAcompte(3500), 1500)
  assert.equal(montantAcompte(1500), 500)
  assert.equal(montantAcompte(15000), 4500)
})

test('simulerPaiement répond avec une référence', async () => {
  const recu = await simulerPaiement({ operateur: 'MTN MoMo', numero: '01 97 12 34 56', montant: 1500, attente: 0 })
  assert.equal(recu.montant, 1500)
  assert.equal(recu.operateur, 'MTN MoMo')
  assert.match(recu.reference, /^SIM-/)
})

test('simulerPaiement refuse un numéro incomplet', async () => {
  await assert.rejects(simulerPaiement({ operateur: 'Moov Money', numero: '12', montant: 500, attente: 0 }))
})

test('versInternational ajoute l’indicatif une seule fois', () => {
  assert.equal(versInternational('01 97 12 34 56'), '2290197123456')
  assert.equal(versInternational('+229 01 97 12 34 56'), '2290197123456')
  assert.equal(versInternational('00229 01 97 12 34 56'), '2290197123456')
  assert.equal(versInternational('90 12 34 56', '228'), '22890123456')
})

test('lienWhatsApp encode le message', () => {
  assert.equal(lienWhatsApp('01 97 12 34 56', 'Bonjour à 10h'), 'https://wa.me/2290197123456?text=Bonjour%20%C3%A0%2010h')
})
