import { test } from 'node:test'
import assert from 'node:assert/strict'
import { versCle, joursOuverts, creneauxDuJour, formatJour } from './creneaux.js'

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
