import { test } from 'node:test'
import assert from 'node:assert/strict'
import { formatDuree } from './temps.js'

test('formatDuree affiche heures et minutes', () => {
  assert.equal(formatDuree(30), '30 min')
  assert.equal(formatDuree(60), '1 h')
  assert.equal(formatDuree(90), '1 h 30')
  assert.equal(formatDuree(180), '3 h')
})
