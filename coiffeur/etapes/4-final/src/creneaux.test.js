import { test } from 'node:test'
import assert from 'node:assert/strict'
import { versCle, joursOuverts, creneauxDuJour, creneauxLibres, formatJour } from './creneaux.js'

test('versCle donne la date locale AAAA-MM-JJ', () => {
  assert.equal(versCle(new Date(2027, 0, 5, 23, 30)), '2027-01-05')
})

test('joursOuverts saute le dimanche', () => {
  // samedi 2 janvier 2027
  const jours = joursOuverts(new Date(2027, 0, 2), 3)
  assert.deepEqual(jours, ['2027-01-02', '2027-01-04', '2027-01-05'])
})

test('creneauxDuJour : le service doit finir avant la fermeture', () => {
  const creneaux = creneauxDuJour(120)
  assert.equal(creneaux[0], '08:00')
  assert.equal(creneaux.at(-1), '17:00')
  assert.ok(creneaux.includes('08:30'))
  assert.equal(creneauxDuJour(30).at(-1), '18:30')
})

test('formatJour écrit la date en toutes lettres', () => {
  assert.equal(formatJour('2027-01-05'), 'mardi 5 janvier')
})

test('creneauxLibres retire les créneaux qui chevauchent un rendez-vous', () => {
  const pris = [
    { date: '2027-01-05', heure: '10:00', duree: 60, statut: 'confirmé' },
    { date: '2027-01-05', heure: '14:00', duree: 60, statut: 'annulé' },
  ]
  const libres = creneauxLibres('2027-01-05', 60, pris, new Date(2027, 0, 4))
  assert.ok(libres.includes('09:00'))
  assert.ok(!libres.includes('09:30'))
  assert.ok(!libres.includes('10:00'))
  assert.ok(!libres.includes('10:30'))
  assert.ok(libres.includes('11:00'))
  assert.ok(libres.includes('14:00'))
})

test("creneauxLibres ne propose pas d'heure passée aujourd'hui", () => {
  const libres = creneauxLibres('2027-01-05', 30, [], new Date(2027, 0, 5, 12, 10))
  assert.equal(libres[0], '12:30')
})
