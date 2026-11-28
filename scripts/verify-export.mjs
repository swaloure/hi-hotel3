import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const rootDir = path.resolve(__dirname, '..')
const outDir = path.join(rootDir, 'out')
const basePath = process.env.EXPECTED_BASE_PATH ?? ''

const routes = [
  '',
  'almaty',
  'astana',
  'booking',
  'booking/almaty',
  'booking/astana',
  'almaty/privacy',
  'almaty/offer',
  'astana/privacy',
  'astana/offer',
]

const pages = new Map()

for (const route of routes) {
  const file = route ? path.join(outDir, route, 'index.html') : path.join(outDir, 'index.html')
  const html = await readFile(file, 'utf8')

  assert.match(html, /<main(?:\s|>)/i, `${route || '/'} must contain <main>`)
  assert.match(html, /<h1(?:\s|>)/i, `${route || '/'} must contain <h1>`)
  pages.set(route, html)
}

const home = pages.get('')
const homeHeader = home.match(/<header[\s\S]*?<\/header>/i)?.[0] ?? ''
const almatyHeader = pages.get('almaty').match(/<header[\s\S]*?<\/header>/i)?.[0] ?? ''
const astanaHeader = pages.get('astana').match(/<header[\s\S]*?<\/header>/i)?.[0] ?? ''
const almatyMessage = encodeURIComponent('Здравствуйте! Пишу с сайта MAZA. Хочу забронировать номер в городе Алматы.')
const astanaMessage = encodeURIComponent('Здравствуйте! Пишу с сайта MAZA. Хочу забронировать номер в городе Астане.')
const almatyWhatsAppUrl = `https://wa.me/77474700422?text=${almatyMessage}`
const astanaWhatsAppUrl = `https://wa.me/77074700422?text=${astanaMessage}`

assert.ok(home.includes(almatyWhatsAppUrl), 'Home page must contain the Almaty WhatsApp booking link')
assert.ok(pages.get('almaty').includes(almatyWhatsAppUrl), 'Almaty page must contain its WhatsApp booking link')
assert.ok(pages.get('astana').includes(astanaWhatsAppUrl), 'Astana page must contain its WhatsApp booking link')
assert.ok(home.includes('id="contacts"'), 'Home page must contain the contact selector')
assert.ok(home.includes(`${basePath}/almaty/#rooms`), 'Home page must offer Almaty rooms after city selection')
assert.ok(home.includes(`href="${basePath}/almaty/privacy/"`), 'Home page must link to the Almaty privacy page')
assert.ok(home.includes(`href="${basePath}/astana/privacy/"`), 'Home page must link to the Astana privacy page')
assert.ok(home.includes(`href="${basePath}/almaty/offer/"`), 'Home page must link to the Almaty offer page')
assert.ok(home.includes(`href="${basePath}/astana/offer/"`), 'Home page must link to the Astana offer page')
assert.ok(pages.get('almaty').includes(`href="${basePath}/almaty/privacy/"`), 'Almaty page must link to its privacy page')
assert.ok(pages.get('almaty').includes(`href="${basePath}/almaty/offer/"`), 'Almaty page must link to its offer page')
assert.ok(!pages.get('almaty').includes(`href="${basePath}/astana/privacy/"`), 'Almaty page must not link to Astana privacy')
assert.ok(!pages.get('almaty').includes(`href="${basePath}/astana/offer/"`), 'Almaty page must not link to Astana offer')
assert.ok(pages.get('astana').includes(`href="${basePath}/astana/privacy/"`), 'Astana page must link to its privacy page')
assert.ok(pages.get('astana').includes(`href="${basePath}/astana/offer/"`), 'Astana page must link to its offer page')
assert.ok(!pages.get('astana').includes(`href="${basePath}/almaty/privacy/"`), 'Astana page must not link to Almaty privacy')
assert.ok(!pages.get('astana').includes(`href="${basePath}/almaty/offer/"`), 'Astana page must not link to Almaty offer')
assert.ok(!homeHeader.includes('/#home'), 'Home header must not contain the Home navigation item')
assert.ok(almatyHeader.includes('href="https://maza.kz/"'), 'Almaty Home navigation item must link to maza.kz')
assert.ok(astanaHeader.includes('href="https://maza.kz/"'), 'Astana Home navigation item must link to maza.kz')
assert.ok(home.includes('aria-label="Instagram"'), 'Home page must contain one Instagram city selector')
assert.ok(pages.get('almaty').includes('https://www.instagram.com/maza_almaty.kz/'), 'Almaty page must contain its Instagram link')
assert.ok(!pages.get('almaty').includes('https://www.instagram.com/maza_astana.kz/'), 'Almaty page must not contain the Astana Instagram link')
assert.ok(pages.get('astana').includes('https://www.instagram.com/maza_astana.kz/'), 'Astana page must contain its Instagram link')
assert.ok(!pages.get('astana').includes('https://www.instagram.com/maza_almaty.kz/'), 'Astana page must not contain the Almaty Instagram link')

assert.ok(pages.get('almaty/privacy').includes('Hi Hotel'), 'almaty/privacy must render Almaty privacy text')
assert.ok(pages.get('almaty/offer').includes('MAZA Almaty'), 'almaty/offer must render Almaty offer text')
assert.ok(pages.get('astana/privacy').includes('СӘТ'), 'astana/privacy must render Astana privacy text')
assert.ok(pages.get('astana/offer').includes('MAZA Astana'), 'astana/offer must render Astana offer text')
assert.ok(pages.get('almaty').includes(`${basePath}/rooms/almaty/room-1-1.jpg`), 'almaty must render local room photos')
assert.ok(pages.get('astana').includes(`${basePath}/rooms/astana/room-1-1.jpg`), 'astana must render local room photos')

console.log(`Verified ${routes.length} exported routes${basePath ? ` under ${basePath}` : ''}.`)
