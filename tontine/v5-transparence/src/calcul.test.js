import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  dateDuTour, attenduParTour, caisseDuTour, tourEnCours, retardataires,
  tirageAuSort, peutRemettre, bilanMembres, nouvelleTontine, payer, remettre, synchroniser,
  deplacer, tirerOrdreRestant, peutRetirer,
  attenduDuTour, verifierChangementRegles, membresActifs, peutAjouter, nouveauCycle,
} from './calcul.js'

// Un petit groupe : 4 membres, 5 000 FCFA par semaine, départ le lundi 4 janvier 2027.
const groupe = () =>
  nouvelleTontine({
    nom: 'Tontine test',
    montant: 5000,
    rythme: 'semaine',
    debut: '2027-01-04',
    membres: [
      { id: 'a', nom: 'Afi' },
      { id: 'b', nom: 'Bella' },
      { id: 'c', nom: 'Cécile' },
      { id: 'd', nom: 'Dédé' },
    ],
    ordre: ['c', 'a', 'd', 'b'],
  })

test('un tour par membre, dans l’ordre choisi', () => {
  const t = groupe()
  assert.equal(t.tours.length, 4)
  assert.deepEqual(t.tours.map((tour) => tour.beneficiaireId), ['c', 'a', 'd', 'b'])
})

test('dateDuTour : chaque semaine ou chaque mois à partir du départ', () => {
  assert.equal(dateDuTour('2027-01-04', 'semaine', 1), '2027-01-04')
  assert.equal(dateDuTour('2027-01-04', 'semaine', 3), '2027-01-18')
  assert.equal(dateDuTour('2027-01-31', 'mois', 2), '2027-02-28')
  assert.equal(dateDuTour('2027-01-15', 'mois', 13), '2028-01-15')
})

test('tout le monde cotise, bénéficiaire compris : 4 × 5 000 = 20 000 FCFA', () => {
  assert.equal(attenduParTour(groupe()), 20000)
})

test('la caisse compte les cotisations du tour', () => {
  let t = groupe()
  t = payer(t, 1, 'a', 'especes', '2027-01-04')
  t = payer(t, 1, 'b', 'momo', '2027-01-04')
  assert.equal(caisseDuTour(t, 1), 10000)
  assert.equal(caisseDuTour(t, 2), 0)
})

test("on ne remet la caisse que lorsqu'elle est complète", () => {
  let t = groupe()
  for (const id of ['a', 'b', 'c']) t = payer(t, 1, id, 'especes', '2027-01-04')
  assert.deepEqual(peutRemettre(t, 1), { possible: false, manque: 5000 })
  t = payer(t, 1, 'd', 'momo', '2027-01-05')
  assert.deepEqual(peutRemettre(t, 1), { possible: true, manque: 0 })
  assert.throws(() => remettre(groupe(), 1, '2027-01-04'), /manque 20\s000\sFCFA/)
})

test('après la remise, le tour en cours avance', () => {
  let t = groupe()
  assert.equal(tourEnCours(t).numero, 1)
  for (const id of ['a', 'b', 'c', 'd']) t = payer(t, 1, id, 'especes', '2027-01-04')
  t = remettre(t, 1, '2027-01-04')
  assert.equal(tourEnCours(t).numero, 2)
  assert.equal(t.tours[0].remisLe, '2027-01-04')
})

test("retardataires : ceux qui n'ont pas payé une fois la date du tour passée", () => {
  let t = groupe()
  t = payer(t, 1, 'a', 'especes', '2027-01-04')
  assert.deepEqual(retardataires(t, 1, '2027-01-03'), [])
  assert.deepEqual(retardataires(t, 1, '2027-01-05').map((m) => m.id), ['b', 'c', 'd'])
})

test('à la fin du cycle, chacun a versé autant qu’il a reçu', () => {
  let t = groupe()
  for (let numero = 1; numero <= 4; numero++) {
    for (const id of ['a', 'b', 'c', 'd']) t = payer(t, numero, id, 'especes', '2027-01-04')
    t = remettre(t, numero, '2027-01-04')
  }
  for (const ligne of bilanMembres(t)) {
    assert.equal(ligne.verse, 20000)
    assert.equal(ligne.recu, 20000)
  }
  assert.equal(tourEnCours(t), null)
})

test('tirageAuSort mélange sans perdre ni doubler personne', () => {
  const ordre = tirageAuSort(['a', 'b', 'c', 'd', 'e'], () => 0.42)
  assert.equal(ordre.length, 5)
  assert.deepEqual([...ordre].sort(), ['a', 'b', 'c', 'd', 'e'])
})

test('payer deux fois le même tour ne compte qu’une fois', () => {
  let t = groupe()
  t = payer(t, 1, 'a', 'especes', '2027-01-04')
  t = payer(t, 1, 'a', 'momo', '2027-01-05')
  assert.equal(caisseDuTour(t, 1), 5000)
})

test('synchroniser : un nouveau membre a son tour à la fin, un membre retiré perd le sien', () => {
  let t = groupe()
  t = payer(t, 1, 'a', 'especes', '2027-01-04')
  t = synchroniser({ ...t, membres: [...t.membres, { id: 'e', nom: 'Esther' }] })
  assert.deepEqual(t.tours.map((tour) => tour.beneficiaireId), ['c', 'a', 'd', 'b', 'e'])
  assert.equal(caisseDuTour(t, 1), 5000, 'les paiements déjà notés restent')
  t = synchroniser({ ...t, membres: t.membres.filter((m) => m.id !== 'd') })
  assert.deepEqual(t.tours.map((tour) => tour.beneficiaireId), ['c', 'a', 'b', 'e'])
})

test('synchroniser recalcule les dates si le rythme change', () => {
  const t = synchroniser({ ...groupe(), rythme: 'mois' })
  assert.equal(t.tours[1].date, '2027-02-04')
})

test("un membre retiré n'est plus compté dans la caisse du tour en cours", () => {
  let t = groupe()
  t = payer(t, 1, 'a', 'especes', '2027-01-04')
  t = payer(t, 1, 'd', 'momo', '2027-01-04')
  t = synchroniser({ ...t, membres: t.membres.filter((m) => m.id !== 'd') })
  assert.equal(caisseDuTour(t, 1), 5000)
  assert.equal(attenduParTour(t), 15000)
})

test('deplacer échange deux tours voisins pas encore remis', () => {
  let t = groupe()
  t = deplacer(t, 2, 'haut')
  assert.deepEqual(t.tours.map((tour) => tour.beneficiaireId), ['a', 'c', 'd', 'b'])
  t = deplacer(t, 4, 'bas')
  assert.deepEqual(t.tours.map((tour) => tour.beneficiaireId), ['a', 'c', 'd', 'b'], 'le dernier ne descend pas')
})

test("un tour déjà remis ne change plus de bénéficiaire", () => {
  let t = groupe()
  for (const id of ['a', 'b', 'c', 'd']) t = payer(t, 1, id, 'especes', '2027-01-04')
  t = remettre(t, 1, '2027-01-04')
  assert.equal(deplacer(t, 2, 'haut'), t)
  t = tirerOrdreRestant(t, () => 0)
  assert.equal(t.tours[0].beneficiaireId, 'c')
  assert.deepEqual([...t.tours.slice(1).map((tour) => tour.beneficiaireId)].sort(), ['a', 'b', 'd'])
})

test('peutRetirer : impossible pour qui a déjà reçu la caisse', () => {
  let t = groupe()
  for (const id of ['a', 'b', 'c', 'd']) t = payer(t, 1, id, 'especes', '2027-01-04')
  t = remettre(t, 1, '2027-01-04')
  assert.match(peutRetirer(t, 'c'), /a déjà reçu la caisse/)
  assert.equal(peutRetirer(t, 'a'), null)
})

// --- Revue du 17 décembre : montants figés, membres partis, garde-fous ---

const cycleAvecDeuxRemises = () => {
  let t = groupe()
  for (const numero of [1, 2]) {
    for (const id of ['a', 'b', 'c', 'd']) t = payer(t, numero, id, 'especes', '2027-01-04')
    t = remettre(t, numero, '2027-01-04')
  }
  return t
}

test('changer la cotisation ne réécrit pas le passé', () => {
  let t = cycleAvecDeuxRemises()
  t = payer(t, 3, 'a', 'especes', '2027-01-18')
  t = { ...t, montant: 10000 }
  assert.equal(attenduDuTour(t, 1), 20000, 'caisse remise au tour 1 inchangée')
  assert.equal(caisseDuTour(t, 3), 5000, 'la cotisation déjà notée garde son montant')
  const c = bilanMembres(t).find((l) => l.id === 'c')
  assert.equal(c.recu, 20000)
  assert.equal(c.verse, 10000)
})

test('verifierChangementRegles protège le tour en cours et les dates du cycle', () => {
  let t = cycleAvecDeuxRemises()
  assert.equal(verifierChangementRegles(t, { ...t, montant: 10000 }), null, 'aucune cotisation notée au tour 3 : permis')
  t = payer(t, 3, 'a', 'especes', '2027-01-18')
  assert.match(verifierChangementRegles(t, { ...t, montant: 10000 }), /déjà notées pour ce tour/)
  assert.match(verifierChangementRegles(t, { ...t, rythme: 'mois' }), /ne peut plus changer le rythme ni la date de départ/)
  assert.equal(verifierChangementRegles(groupe(), { ...groupe(), rythme: 'mois' }), null)
})

test('un tour ne se remet qu’une fois, et seulement le tour en cours', () => {
  const t = cycleAvecDeuxRemises()
  assert.throws(() => remettre(t, 1, '2027-02-01'), /déjà été remise/)
  assert.throws(() => remettre(t, 4, '2027-02-01'), /pas le tour en cours/)
})

test('on ne note pas de cotisation sur un tour remis ni pour un inconnu', () => {
  const t = cycleAvecDeuxRemises()
  assert.equal(payer(t, 1, 'a', 'momo', '2027-01-05'), t)
  assert.equal(payer(t, 3, 'zz', 'momo', '2027-01-18'), t)
})

test('un membre qui part reste dans l’historique avec ce qu’il a versé', () => {
  let t = groupe()
  t = payer(t, 1, 'd', 'momo', '2027-01-04')
  t = synchroniser({ ...t, membres: t.membres.map((m) => (m.id === 'd' ? { ...m, parti: true } : m)) })
  assert.equal(membresActifs(t).length, 3)
  assert.equal(attenduParTour(t), 15000)
  assert.equal(caisseDuTour(t, 1), 0, 'sa cotisation du tour ouvert ne compte plus (à lui rembourser)')
  assert.ok(t.membres.find((m) => m.id === 'd'), 'il reste connu')
  assert.deepEqual(t.tours.map((tour) => tour.beneficiaireId), ['c', 'a', 'b'])
})

test('peutRetirer : ni qui a reçu, ni le bénéficiaire du tour en cours une fois des cotisations notées', () => {
  let t = cycleAvecDeuxRemises()
  assert.match(peutRetirer(t, 'c'), /a déjà reçu la caisse/)
  assert.equal(peutRetirer(t, 'd'), null)
  t = payer(t, 3, 'a', 'especes', '2027-01-18')
  assert.match(peutRetirer(t, 'd'), /doit recevoir la caisse de ce tour/)
})

test('peutAjouter : pas de nouveau membre une fois une caisse remise', () => {
  assert.equal(peutAjouter(groupe()), null)
  assert.match(peutAjouter(cycleAvecDeuxRemises()), /prochain cycle/)
})

test('nouveauCycle : mêmes membres, même ordre, tours remis à zéro, ancien cycle archivé', () => {
  let t = groupe()
  for (let numero = 1; numero <= 4; numero++) {
    for (const id of ['a', 'b', 'c', 'd']) t = payer(t, numero, id, 'especes', '2027-01-04')
    t = remettre(t, numero, '2027-01-04')
  }
  const suivant = nouveauCycle(t)
  assert.equal(suivant.debut, '2027-02-01', 'le cycle suivant commence une période après le dernier tour')
  assert.deepEqual(suivant.tours.map((tour) => tour.beneficiaireId), ['c', 'a', 'd', 'b'])
  assert.equal(suivant.tours.every((tour) => !tour.remisLe && Object.keys(tour.paiements).length === 0), true)
  assert.equal(suivant.cycles.length, 1)
  assert.equal(suivant.cycles[0].tours.length, 4)
})
