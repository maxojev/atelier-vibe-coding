// Usage : npm run demo
// Construit les versions de la Tontine et les sert derrière un menu, sans Internet.
// Ordinateur : http://localhost:5180 ; téléphone (même Wi-Fi) : l'adresse « Réseau » affichée.
import fs from 'node:fs'
import http from 'node:http'
import os from 'node:os'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const racine = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dossierTontine = path.join(racine, 'tontine')
const sortie = path.join(dossierTontine, 'demo', 'dist')
const PORT = Number(process.env.PORT) || 5180

const DESCRIPTIONS = {
  0: ['Le squelette', "Ce que l'IA produit sans direction : dégradés violets, emojis."],
  1: ['La direction visuelle', "Le carnet d'écolier de la trésorière, et les consignes CLAUDE.md."],
  2: ['Membres et règles', 'Ajouter, modifier, retirer ; cotisation, rythme, départ.'],
  3: ['Cotisations et caisse', 'Le calcul du POC branché : tampons « Payé », caisse du tour.'],
  4: ['Les tours', "Remise de la caisse, ordre des bénéficiaires, bilan par membre."],
  5: ['Retards et transparence', 'Rappels WhatsApp privés, point du tour partagé au groupe.'],
}

const versions = fs
  .readdirSync(dossierTontine)
  .filter((nom) => /^v\d+-/.test(nom))
  .sort((a, b) => parseInt(a.slice(1)) - parseInt(b.slice(1)))

if (!process.argv.includes('--sans-construire')) {
  fs.rmSync(sortie, { recursive: true, force: true })
  for (const dossier of versions) {
    const n = parseInt(dossier.slice(1))
    process.stdout.write(`Construction de la v${n}… `)
    // Chemin relatif au dossier de la version : pas d'espace à protéger (Windows : « C:\Users\Jean Dupont\… »).
    const dossierSortie = path.relative(path.join(dossierTontine, dossier), path.join(sortie, `v${n}`))
    const resultat = spawnSync('npm', ['run', 'build', '-w', `tontine-v${n}`, '--', '--base', `/v${n}/`, '--outDir', dossierSortie, '--emptyOutDir', '--logLevel', 'error'], {
      cwd: racine,
      stdio: ['ignore', 'ignore', 'inherit'],
      shell: process.platform === 'win32',
    })
    if (resultat.status !== 0) {
      console.error(`\nLa v${n} ne se construit pas : corrigez-la, puis relancez npm run demo.`)
      process.exit(1)
    }
    console.log('ok')
  }
  fs.writeFileSync(path.join(sortie, 'index.html'), menu(versions.map((d) => parseInt(d.slice(1)))))
}

function menu(numeros) {
  const derniere = Math.max(...numeros)
  const carte = (n) => {
    const [titre, texte] = DESCRIPTIONS[n] ?? [`Version ${n}`, '']
    return `<a class="carte${n === derniere ? ' finale' : ''}" href="/v${n}/"><span class="numero">v${n}</span><span><strong>${titre}</strong><br><small>${texte}</small></span></a>`
  }
  return `<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Tontine · de l'idée au MVP</title><link rel="icon" href="data:,">
<style>
  body { margin: 0; background: #f7f2e7; color: #1f2d4d; font-family: system-ui, sans-serif; }
  main { max-width: 40rem; margin: 0 auto; padding: 2.5rem 1.25rem 4rem; }
  h1 { font-family: "Iowan Old Style", Palatino, Georgia, serif; font-size: 2rem; margin: 0.25rem 0 0; }
  h2 { font-family: "Iowan Old Style", Palatino, Georgia, serif; margin: 2.5rem 0 0.75rem; }
  p.sous { color: #6f6a5f; margin: 0; }
  .carte { display: flex; gap: 1rem; align-items: center; background: #fffdf7; border-radius: 4px; box-shadow: 0 1px 2px #0001; padding: 1rem 1.25rem; margin-top: 0.75rem; color: inherit; text-decoration: none; }
  .carte:hover { box-shadow: 0 2px 8px #0002; }
  .numero { font-weight: 700; font-size: 1.25rem; min-width: 2.25rem; }
  .finale { border: 2px solid #b42318; }
  .finale .numero { color: #b42318; }
  small { color: #6f6a5f; }
  .mention { margin-top: 3rem; border-left: 2px solid #e0625a; padding-left: 0.75rem; font-size: 0.8rem; font-style: italic; color: #6f6a5f; }
</style></head><body><main>
<p class="sous">Démonstration</p>
<h1>La Tontine, de l'idée au MVP</h1>
<p class="sous">On commence par la fin, puis on remonte version par version.</p>
<h2>Le MVP</h2>
${carte(derniere)}
<h2>Comment on y est arrivé</h2>
<p class="sous">Avant tout écran : l'idée, le besoin, l'existant, l'angle et le choix de l'outil (<code>tontine/docs</code>), puis le POC du calcul, dans le terminal : <code>npm run poc</code>.</p>
${numeros.filter((n) => n !== derniere).map(carte).join('\n')}
<p class="sous" style="margin-top:1.5rem">Pour revenir à ce menu depuis une version : bouton « retour » du navigateur.</p>
<p class="mention">Le carnet sert uniquement à tenir les comptes d'une tontine entre personnes qui se connaissent. Il ne collecte, ne conserve et ne transfère aucun argent.</p>
</main></body></html>`
}

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.json': 'application/json' }

const serveur = http.createServer((requete, reponse) => {
  // Une adresse mal formée (envoyée par n'importe quel téléphone du Wi-Fi) ne doit pas arrêter la démonstration.
  let chemin
  try {
    chemin = decodeURIComponent(new URL(requete.url, 'http://x').pathname)
  } catch {
    reponse.writeHead(400, { 'content-type': 'text/plain; charset=utf-8' }).end('Adresse invalide')
    return
  }
  let fichier = path.normalize(path.join(sortie, chemin))
  // On ne sert que ce qui est dans le dossier de la démonstration.
  if (path.relative(sortie, fichier).startsWith('..')) {
    reponse.writeHead(403).end()
    return
  }
  if (fs.existsSync(fichier) && fs.statSync(fichier).isDirectory()) fichier = path.join(fichier, 'index.html')
  if (!fs.existsSync(fichier)) {
    reponse.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' }).end('Page introuvable')
    return
  }
  reponse.writeHead(200, { 'content-type': TYPES[path.extname(fichier)] ?? 'application/octet-stream' })
  fs.createReadStream(fichier).pipe(reponse)
})

serveur.on('error', (erreur) => {
  if (erreur.code === 'EADDRINUSE') {
    console.error(`\nLe port ${PORT} est déjà utilisé (la démonstration tourne peut-être déjà dans une autre fenêtre).`)
    console.error(`Fermez-la, ou lancez sur un autre port : PORT=5181 npm run demo\n`)
  } else {
    console.error(`\nLe serveur de démonstration n'a pas pu démarrer : ${erreur.message}\n`)
  }
  process.exit(1)
})

serveur.listen(PORT, '0.0.0.0', () => {
  console.log(`\nMenu de la démonstration Tontine :`)
  console.log(`  Ordinateur : http://localhost:${PORT}/`)
  for (const adresses of Object.values(os.networkInterfaces())) {
    for (const a of adresses ?? []) if (a.family === 'IPv4' && !a.internal) console.log(`  Réseau     : http://${a.address}:${PORT}/`)
  }
  console.log('\nCtrl + C pour arrêter.\n')
})
