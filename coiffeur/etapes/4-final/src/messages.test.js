import { test } from 'node:test'
import assert from 'node:assert/strict'
import { messageAuSalon, messageRappel, messageDemandeAcompte } from './messages.js'

const rdv = { date: '2027-01-05', heure: '10:00', nom: 'Afi Mensah', prix: 5000 }

test('messageAuSalon résume le rendez-vous', () => {
  assert.equal(
    messageAuSalon(rdv, 'Tresses simples'),
    "Bonjour, c'est Afi Mensah. J'ai demandé un rendez-vous pour Tresses simples le mardi 5 janvier à 10h00.",
  )
})

test("messageRappel mentionne l'acompte quand il est payé", () => {
  const texte = messageRappel({ ...rdv, paiement: { montant: 1500 } }, 'Tresses simples', 'Salon Belle Tresse')
  assert.match(texte, /^Bonjour Afi Mensah, le Salon Belle Tresse vous rappelle/)
  assert.match(texte, /Acompte reçu : 1\s500\sFCFA/)
})

test("messageDemandeAcompte donne le montant et l'endroit où payer", () => {
  const texte = messageDemandeAcompte(rdv, 'Tresses simples', 'Salon Belle Tresse', 1500)
  assert.match(texte, /^Bonjour Afi Mensah, le Salon Belle Tresse a validé votre demande/)
  assert.match(texte, /acompte de 1\s500\sFCFA/)
  assert.match(texte, /Mes prochains rendez-vous/)
})
