import { test } from 'node:test'
import assert from 'node:assert/strict'
import { separerTelephone, assemblerTelephone, verifierTelephone } from './telephone.js'

test('assemblerTelephone ajoute l’indicatif choisi', () => {
  assert.equal(assemblerTelephone('229', '01 97 12 34 56'), '+229 01 97 12 34 56')
  assert.equal(assemblerTelephone('228', ' 90 12 34 56 '), '+228 90 12 34 56')
})

test('separerTelephone retrouve le pays, Bénin par défaut', () => {
  assert.deepEqual(separerTelephone('+228 90 12 34 56'), { indicatif: '228', local: '90 12 34 56' })
  assert.deepEqual(separerTelephone('01 97 12 34 56'), { indicatif: '229', local: '01 97 12 34 56' })
  assert.deepEqual(separerTelephone(''), { indicatif: '229', local: '' })
})

test('verifierTelephone contrôle le nombre de chiffres selon le pays', () => {
  assert.equal(verifierTelephone('+229 01 97 12 34 56'), null)
  assert.equal(verifierTelephone('+228 90 12 34 56'), null)
  assert.equal(verifierTelephone('+229 97 12 34 56'), 'Un numéro au Bénin compte 10 chiffres (ex. 01 97 12 34 56).')
  assert.equal(verifierTelephone('+228 01 90 12 34 56'), 'Un numéro au Togo compte 8 chiffres (ex. 90 12 34 56).')
  assert.equal(verifierTelephone('+33 6 12 34'), 'Un numéro en France compte 9 chiffres (ex. 6 12 34 56 78).')
  assert.equal(verifierTelephone('+229 '), 'Indiquez un numéro de téléphone.')
})
