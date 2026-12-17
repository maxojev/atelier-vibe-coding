import { test } from 'node:test'
import assert from 'node:assert/strict'
import { estUneTontine } from './stockage.js'
import { tontineExemple } from './donnees.js'

test('estUneTontine accepte l’exemple et refuse des données abîmées', () => {
  assert.equal(estUneTontine(tontineExemple()), true)
  assert.equal(estUneTontine(null), false)
  assert.equal(estUneTontine({ ...tontineExemple(), membres: {} }), false)
  assert.equal(estUneTontine({ ...tontineExemple(), debut: undefined }), false)
  assert.equal(estUneTontine({ ...tontineExemple(), montant: '5000' }), false)
})
