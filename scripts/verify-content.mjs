import { readFileSync } from 'node:fs'
import path from 'node:path'
import { DIVISIONS } from '../src/content/divisions.js'
import { HOME_CONTENT } from '../src/content/home.js'
import { ABOUT_CONTENT } from '../src/content/about.js'

const SRC_DIR = path.resolve('src/content/source')
const read = (name) => readFileSync(path.join(SRC_DIR, name), 'utf8').replace(/\r\n/g, '\n')

// Normalise whitespace & Markdown syntax wrappers only (keep exact wording, punctuation & casing)
function norm(str = '') {
  return String(str)
    .replace(/\u00A0/g, ' ')
    .replace(/\\\|/g, '|')
    .replace(/\*\*/g, '')
    .replace(/^\*(.+)\*$/, '$1')
    .replace(/\s+/g, ' ')
    .trim()
}

function stripBold(line) {
  return norm(line.replace(/^\*\*(.+?)\*\*$/, '$1'))
}

function parseDivision1(md) {
  const lines = md.split('\n')
  const services = []
  let inDiv1 = false
  let inAdditional = false
  const additional = []
  const homeParas = []
  let closingLine = ''
  let section = 'home'

  for (const raw of lines) {
    const line = raw.trim()
    if (!line) continue
    if (line === '**HOME**') {
      section = 'home'
      continue
    }
    if (line === '**Our Professional Commitment**') {
      section = 'commitment'
      continue
    }
    if (line.includes('Professional Expertise. Global Maritime Reach.')) {
      closingLine = stripBold(line)
      continue
    }
    if (line.startsWith('**Division 1:')) {
      inDiv1 = true
      inAdditional = false
      section = 'div1'
      continue
    }
    if (line.startsWith('**Additional Surveying')) {
      inDiv1 = false
      inAdditional = true
      section = 'additional'
      continue
    }
    if (section === 'home') {
      homeParas.push(norm(line))
    } else if (inDiv1) {
      const m = line.match(/^\d+\.\s+(.+)$/)
      if (m) services.push(norm(m[1]))
    } else if (inAdditional) {
      additional.push(norm(line))
    }
  }

  return { homeParas, closingLine, services, additional }
}

function parseDivisionDoc(md, { hasDataInputs = false, hasDisclaimer = false, hasCommitment = false }) {
  const lines = md.split('\n')
  let state = 'intro'
  const intro = []
  let currentService = null
  const services = []
  const deliverables = []
  const dataInputs = []
  const disclaimer = []
  const commitment = []
  let closingLine = ''

  for (const raw of lines) {
    const line = norm(raw)
    if (!line) continue

    // Closing line (last bold sentence starting with Zenith or ZEMS)
    if (
      (line.startsWith('Zenith Maritime Solutions –') || line.startsWith('ZEMS –')) &&
      state !== 'intro'
    ) {
      closingLine = line
      continue
    }

    if (/^(Core Remote Consultancy Services|Our Core Consultancy Services)$/i.test(line)) {
      state = 'services'
      continue
    }
    if (/^Remote Consultancy & Reporting$/i.test(line)) {
      state = 'dataInputs'
      continue
    }
    if (/^(Our Deliverables|Professional Deliverables)$/i.test(line)) {
      state = 'deliverables'
      continue
    }
    if (hasCommitment && /^Our Commitment$/i.test(line)) {
      state = 'commitment'
      continue
    }

    if (state === 'intro') {
      if (
        !line.startsWith('Division ') &&
        !line.includes('|')
      ) {
        intro.push(line)
      }
    } else if (state === 'services') {
      const m = raw.trim().match(/^\*\*(\d+)\.\s+(.+?)\*\*$/)
      if (m) {
        currentService = { name: norm(m[2]), points: [] }
        services.push(currentService)
        continue
      }
      if (line.startsWith('- ') && currentService) {
        currentService.points.push(norm(line.slice(2)))
      }
    } else if (state === 'dataInputs' && hasDataInputs) {
      if (line.startsWith('- ')) {
        dataInputs.push(norm(line.slice(2)))
      }
    } else if (state === 'deliverables') {
      if (line.startsWith('- ')) {
        deliverables.push(norm(line.slice(2)))
      } else if (hasDisclaimer && !line.startsWith('Depending on') && !line.startsWith('Following completion')) {
        disclaimer.push(line)
      }
    } else if (state === 'commitment' && hasCommitment) {
      commitment.push(line)
    }
  }

  return {
    intro,
    services,
    deliverables,
    dataInputs,
    disclaimer: norm(disclaimer.join(' ')),
    commitment,
    closingLine,
  }
}

function parseAbout(md) {
  const lines = md.split('\n')
  let state = 'top'
  const vision = []
  const mission = []
  const values = []
  let currentValue = null
  const ceoParas = []
  let ceoClosing = ''

  for (const raw of lines) {
    const t = raw.trim()
    const line = norm(t)
    if (!line) continue

    if (line === 'Our Vision') { state = 'vision'; continue }
    if (line === 'Our Mission') { state = 'mission'; continue }
    if (line === 'Our Core Values') { state = 'values'; continue }
    if (line === 'Message from the Chief Executive Officer') { state = 'ceo'; continue }

    if (state === 'vision') {
      vision.push(line)
    } else if (state === 'mission') {
      mission.push(line)
    } else if (state === 'values') {
      const m = t.match(/^\*\*(\d+)\.\s+(.+?)\*\*$/)
      if (m) {
        currentValue = { title: norm(m[2]), body: '' }
        values.push(currentValue)
      } else if (currentValue) {
        currentValue.body = norm(currentValue.body ? `${currentValue.body} ${line}` : line)
      }
    } else if (state === 'ceo') {
      if (line.startsWith('Our Commitment:')) {
        ceoClosing = line
      } else if (line === 'Chief Executive Officer' || line === 'Zenith Maritime Solutions (ZEMS)') {
        // signature lines
      } else {
        ceoParas.push(line)
      }
    }
  }

  return { vision, mission, values, ceoParas, ceoClosing }
}

const mismatches = []
const check = (label, expected, actual) => {
  const e = norm(expected)
  const a = norm(actual)
  if (e !== a) {
    mismatches.push({ label, expected: e, actual: a })
  }
}

const checkArray = (label, expectedArr, actualArr) => {
  if (expectedArr.length !== actualArr.length) {
    mismatches.push({
      label: `${label} [length]`,
      expected: String(expectedArr.length),
      actual: String(actualArr.length),
    })
  }
  const len = Math.max(expectedArr.length, actualArr.length)
  for (let i = 0; i < len; i += 1) {
    check(`${label}[${i}]`, expectedArr[i] ?? '<MISSING>', actualArr[i] ?? '<MISSING>')
  }
}

// --- Verify Home & Division 1 ---
const d1Src = parseDivision1(read('home-and-division-1.md'))
const d1Data = DIVISIONS.find((d) => d.id === 'surveying-inspection')
checkArray('home.paragraphs', d1Src.homeParas, HOME_CONTENT.paragraphs)
check('home.cta.body', d1Src.closingLine, HOME_CONTENT.cta.body)
check('div1.closingLine', d1Src.closingLine, d1Data.closingLine)
checkArray(
  'div1.services.names',
  d1Src.services,
  d1Data.services.map((s) => s.name)
)
checkArray('div1.additionalCapabilities', d1Src.additional, d1Data.additionalCapabilities)

// --- Verify Division 2 ---
const d2Src = parseDivisionDoc(read('division-2-assurance-vetting.md'), {
  hasDisclaimer: true,
})
const d2Data = DIVISIONS.find((d) => d.id === 'assurance-vetting')
checkArray('div2.intro', d2Src.intro, d2Data.intro)
check('div2.services.count', String(d2Src.services.length), String(d2Data.services.length))
d2Src.services.forEach((svc, i) => {
  const target = d2Data.services[i]
  check(`div2.service[${i + 1}].name`, svc.name, target?.name ?? '<MISSING>')
  checkArray(`div2.service[${i + 1}].points`, svc.points, target?.points ?? [])
})
checkArray('div2.deliverables', d2Src.deliverables, d2Data.deliverables)
check('div2.disclaimer', d2Src.disclaimer, d2Data.disclaimer)
check('div2.closingLine', d2Src.closingLine, d2Data.closingLine)

// --- Verify Division 3 ---
const d3Src = parseDivisionDoc(read('division-3-voyage-performance.md'), {
  hasDataInputs: true,
  hasCommitment: true,
})
const d3Data = DIVISIONS.find((d) => d.id === 'voyage-performance')
checkArray('div3.intro', d3Src.intro, d3Data.intro)
check('div3.services.count', String(d3Src.services.length), String(d3Data.services.length))
d3Src.services.forEach((svc, i) => {
  const target = d3Data.services[i]
  check(`div3.service[${i + 1}].name`, svc.name, target?.name ?? '<MISSING>')
  checkArray(`div3.service[${i + 1}].points`, svc.points, target?.points ?? [])
})
checkArray('div3.dataInputs', d3Src.dataInputs, d3Data.dataInputs)
checkArray('div3.deliverables', d3Src.deliverables, d3Data.deliverables)
checkArray('div3.commitment', d3Src.commitment, d3Data.commitment)
check('div3.closingLine', d3Src.closingLine, d3Data.closingLine)

// --- Verify About ---
const aboutSrc = parseAbout(read('about.md'))
checkArray('about.vision', aboutSrc.vision, ABOUT_CONTENT.visionMission.vision.paragraphs)
checkArray('about.mission', aboutSrc.mission, ABOUT_CONTENT.visionMission.mission.paragraphs)
check('about.coreValues.count', String(aboutSrc.values.length), String(ABOUT_CONTENT.coreValues.length))
aboutSrc.values.forEach((v, i) => {
  const target = ABOUT_CONTENT.coreValues[i]
  check(`about.coreValue[${i + 1}].title`, v.title, target?.title ?? '<MISSING>')
  check(`about.coreValue[${i + 1}].body`, v.body, target?.body ?? '<MISSING>')
})
checkArray('about.ceoMessage.paragraphs', aboutSrc.ceoParas, ABOUT_CONTENT.ceoMessage.paragraphs)
check('about.ceoMessage.closingLine', aboutSrc.ceoClosing, ABOUT_CONTENT.ceoMessage.closingLine)

// --- Summary ---
if (mismatches.length === 0) {
  console.log(
    `[OK] verify:content passed — 0 mismatches across 42 services (${d1Data.services.length}+${d2Data.services.length}+${d3Data.services.length}), bullets, deliverables, data inputs, values, disclaimer, CEO message & closing lines.`
  )
  process.exit(0)
} else {
  console.error(`[FAIL] verify:content found ${mismatches.length} mismatch(es):`)
  for (const m of mismatches) {
    console.error(`\n- ${m.label}`)
    console.error(`  EXPECTED: ${m.expected}`)
    console.error(`  ACTUAL:   ${m.actual}`)
  }
  process.exit(1)
}
