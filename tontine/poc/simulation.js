// Simulation d'un cycle complet, dans le terminal : node simulation.js
import { nouvelleTontine, tirageAuSort, payer, remettre, caisseDuTour, bilanMembres, attenduParTour } from './calcul.js'
import { formatFCFA } from './argent.js'

const membres = ['Afiwa', 'Bella', 'Cécile', 'Dédé'].map((nom) => ({ id: nom.toLowerCase(), nom }))
const ordre = tirageAuSort(membres.map((m) => m.id))
let t = nouvelleTontine({ nom: 'Tontine du marché', montant: 5000, rythme: 'semaine', debut: '2027-01-04', membres, ordre })

const nom = (id) => membres.find((m) => m.id === id).nom
console.log(`\n${t.nom} : ${membres.length} membres, ${formatFCFA(t.montant)} par semaine, caisse de ${formatFCFA(attenduParTour(t))} par tour.`)
console.log(`Ordre tiré au sort : ${t.tours.map((tour) => nom(tour.beneficiaireId)).join(' → ')}\n`)

for (const tour of t.tours) {
  for (const m of membres) t = payer(t, tour.numero, m.id, Math.random() < 0.5 ? 'especes' : 'momo', tour.date)
  t = remettre(t, tour.numero, tour.date)
  console.log(`Tour ${tour.numero}, ${tour.date} : caisse ${formatFCFA(caisseDuTour(t, tour.numero))} remise à ${nom(tour.beneficiaireId)}`)
}

console.log('\nBilan : chacun a versé autant qu’il a reçu.')
for (const ligne of bilanMembres(t)) console.log(`  ${ligne.nom.padEnd(8)} versé ${formatFCFA(ligne.verse)}, reçu ${formatFCFA(ligne.recu)}`)
console.log('')
