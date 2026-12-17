import { test } from 'node:test'
import assert from 'node:assert/strict'
import { formatFCFA } from './argent.js'

test('formatFCFA sépare les milliers et ajoute FCFA', () => {
  assert.equal(formatFCFA(5000), '5 000 FCFA'.replaceAll(' ', '\u00a0'))
  assert.equal(formatFCFA(12500), '12 500 FCFA'.replaceAll(' ', '\u00a0'))
  assert.equal(formatFCFA(0), '0 FCFA'.replaceAll(' ', '\u00a0'))
  assert.equal(formatFCFA(1500000), '1 500 000 FCFA'.replaceAll(' ', '\u00a0'))
})
