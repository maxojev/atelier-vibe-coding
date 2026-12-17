import { test } from 'node:test'
import assert from 'node:assert/strict'
import { versCle, formatJour, formatDateCourte } from './dates.js'

test('versCle donne la date locale AAAA-MM-JJ', () => {
  assert.equal(versCle(new Date(2027, 0, 4, 23, 30)), '2027-01-04')
})

test('formatJour écrit la date en toutes lettres', () => {
  assert.equal(formatJour('2027-01-04'), 'lundi 4 janvier')
})

test('formatDateCourte garde l’année', () => {
  assert.equal(formatDateCourte('2027-01-05'), '5 janv. 2027')
})
