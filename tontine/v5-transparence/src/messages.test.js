import { test } from 'node:test'
import assert from 'node:assert/strict'
import { messageRappel, messageRecap } from './messages.js'
import { nouvelleTontine, payer, remettre } from './calcul.js'
import { lienWhatsApp, lienPartage } from './whatsapp.js'

const membres = [
  { id: 'a', nom: 'Afiwa Mensah', telephone: '+229 01 97 11 22 33' },
  { id: 'b', nom: 'Bella Houngbo', telephone: '+228 90 12 34 56' },
  { id: 'c', nom: 'Cécile Adjovi', telephone: '+229 01 52 33 19 64' },
]
const groupe = () => nouvelleTontine({ nom: 'Tontine du marché', montant: 5000, rythme: 'semaine', debut: '2027-01-04', membres })

test('messageRappel est poli, privé, et donne le montant', () => {
  const t = groupe()
  const texte = messageRappel(t, t.tours[0], membres[1])
  assert.match(texte, /^Bonjour Bella Houngbo,/)
  assert.match(texte, /5\s000\sFCFA/)
  assert.match(texte, /tour 1 du lundi 4 janvier/)
  assert.match(texte, /Afiwa Mensah/, 'rappelle à qui revient la caisse')
})

test('messageRecap d’un tour ouvert ne nomme personne : des chiffres seulement', () => {
  let t = payer(groupe(), 1, 'a', 'especes', '2027-01-04')
  t = payer(t, 1, 'b', 'momo', '2027-01-04')
  const texte = messageRecap(t, t.tours[0])
  assert.match(texte, /Cotisations notées : 2 sur 3/)
  assert.match(texte, /10\s000\sFCFA sur 15\s000\sFCFA, pour Afiwa Mensah/)
  assert.doesNotMatch(texte, /Bella|Cécile/, 'ni les payeurs ni les autres : on ne peut rien déduire')
})

test('messageRecap d’un tour remis annonce le tour suivant', () => {
  let t = groupe()
  for (const m of membres) t = payer(t, 1, m.id, 'especes', '2027-01-04')
  t = remettre(t, 1, '2027-01-04')
  const texte = messageRecap(t, t.tours[0])
  assert.match(texte, /15\s000\sFCFA remise à Afiwa Mensah le lundi 4 janvier/)
  assert.match(texte, /Les 3 membres ont cotisé/)
  assert.doesNotMatch(texte, /Cécile/)
  assert.match(texte, /Prochain tour : lundi 11 janvier, pour Bella Houngbo/)
})

test('lienWhatsApp vers un membre, lienPartage sans destinataire', () => {
  assert.equal(lienWhatsApp('+228 90 12 34 56', 'Bonjour'), 'https://wa.me/22890123456?text=Bonjour')
  assert.equal(lienPartage('Point du tour'), 'https://wa.me/?text=Point%20du%20tour')
})
