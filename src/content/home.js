/**
 * Home page copy built verbatim from client source documents in src/content/source/.
 * v2: clean numbered eyebrows ("01 · Who we work with"), zero waypoints or coordinates.
 */

export const HOME_CONTENT = {
  paragraphs: [
    'Zenith Maritime Solutions (ZEMS) is a UK-based maritime services company supported by a global network of experienced maritime professionals and industry associates. We provide a comprehensive range of marine surveying, vessel inspection, cargo assessment and technical consultancy services to clients across the international shipping and maritime sectors.',
    'Our surveying network comprises suitably experienced maritime professionals, including Master Mariners and Chief Engineers, with extensive seagoing, technical and shore-based industry experience. Associates are engaged according to the nature, scope and technical requirements of each assignment and are expected to work in accordance with applicable professional standards, relevant industry practices and agreed client instructions.',
    'We aim to deliver independent, objective and professionally conducted surveying and inspection services, supporting shipowners, operators, charterers, P&I interests, insurers, cargo interests, shipping agents and other maritime stakeholders.',
  ],
  hero: {
    eyebrow: 'UK maritime consultancy',
    headlineLine1: 'Expertise on deck.',
    headlineLine2: 'Insight from data.',
    supporting:
      'Marine surveying, vessel vetting and voyage performance consultancy, delivered by Master Mariners and Chief Engineers.',
    primaryCta: 'Request a surveyor',
    secondaryCta: 'Our services',
    trustItems: [
      { label: 'Independent', icon: 'Scale' },
      { label: 'Master Mariners & Chief Engineers', icon: 'Anchor' },
      { label: 'UK headquartered', icon: 'MapPin' },
    ],
  },
  voyage: {
    eyebrow: 'The ZEMS standard',
    stage1Title: 'Every voyage carries risk.',
    stage1Body:
      'From pre-purchase inspections to casualty investigations, decisions at sea depend on independent, documented findings.',
    stage2Line1: 'Every decision',
    stage2Line2: 'needs evidence.',
    stage2Sub:
      'Independent surveys, remote assurance and voyage data analysis, reported clearly within the agreed scope.',
    line1: 'Navigating expertise.',
    line2Prefix: 'Delivering ',
    line2Accent: 'solutions.',
    closing:
      'Independent marine surveying, assurance and voyage performance consultancy for shipowners, operators, charterers and their insurers.',
    ctaLabel: 'Request a surveyor',
  },
  whoWeServe: {
    eyebrow: '01 · Who we work with',
    title: 'Supporting every stakeholder in the voyage.',
  },
  commitment: {
    eyebrow: '02 · Our commitment',
    title: 'Independent. Objective. Documented.',
    intro:
      'At Zenith Maritime Solutions (ZEMS), we recognise the importance of accuracy, impartiality, confidentiality and professional integrity in marine surveying.',
    body:
      'Our objective is to provide clients with clearly documented findings, practical technical observations and professional reports within the agreed scope of each assignment, assisting them in making informed operational, commercial and risk-management decisions.',
    caption: 'Vessel condition survey',
    pillars: [
      {
        number: '01',
        title: 'Accuracy',
        body: 'Clearly documented findings grounded in factual observation within the agreed scope.',
      },
      {
        number: '02',
        title: 'Impartiality',
        body: 'Independent and objective reporting supporting informed commercial and risk decisions.',
      },
      {
        number: '03',
        title: 'Confidentiality',
        body: 'Discreet stewardship of client records, inspection findings and assignment documentation.',
      },
      {
        number: '04',
        title: 'Professional integrity',
        body: 'Work conducted in accordance with applicable standards, practices and agreed instructions.',
      },
    ],
  },
  divisions: {
    eyebrow: '03 · Three divisions',
    title: 'Three divisions. One standard.',
    intro:
      'Onboard attendance where physical verification matters; remote assurance and voyage performance analysis where speed and data clarity count.',
  },
  serviceFinder: {
    eyebrow: '04 · Service index',
    title: 'Find the service you need.',
    intro:
      'Search across marine surveying, remote marine assurance and voyage performance consultancy, or filter by delivery mode and division.',
  },
  process: {
    eyebrow: '05 · How we work',
    title: 'From instruction to report.',
    intro:
      'A structured workflow from initial instruction to documented report, whether attending onboard or reviewing remotely.',
    draft: true,
    steps: [
      {
        number: '01',
        title: 'Instruction received',
        body: 'Scope, vessel, port and required timing confirmed against agreed client instructions.',
        draft: true,
      },
      {
        number: '02',
        title: 'Suitable associate appointed',
        body: 'A Master Mariner, Chief Engineer or specialist matched directly to the assignment.',
        draft: true,
      },
      {
        number: '03',
        title: 'Attendance or remote review',
        body: 'Onboard physical inspection or structured remote review conducted to applicable standards.',
        draft: true,
      },
      {
        number: '04',
        title: 'Clear, documented report',
        body: 'Practical technical observations and professional findings within the agreed scope.',
        draft: true,
      },
    ],
  },
  people: {
    eyebrow: '06 · People and network',
    title: 'Seagoing experience behind every report.',
    body: 'Our surveying network comprises suitably experienced maritime professionals, including Master Mariners and Chief Engineers, with extensive seagoing, technical and shore-based industry experience. Associates are engaged according to the nature, scope and technical requirements of each assignment and are expected to work in accordance with applicable professional standards, relevant industry practices and agreed client instructions.',
    mapCaption: 'Associates engaged worldwide according to each assignment.',
    credentials: [
      {
        id: 'masters',
        title: 'Master Mariners',
        detail: 'Seagoing command, deck, cargo, navigation and vetting experience.',
        icon: 'Compass',
      },
      {
        id: 'engineers',
        title: 'Chief Engineers',
        detail: 'Technical machinery, hull and engineering inspection experience.',
        icon: 'Gauge',
      },
      {
        id: 'specialists',
        title: 'Industry associates',
        detail: 'Engaged according to the nature, scope and technical requirements of each assignment.',
        icon: 'ShieldCheck',
      },
    ],
  },
  remote: {
    eyebrow: '07 · Remote delivery',
    title: 'Beyond geographical boundaries.',
    intro:
      'Modern marine assurance and voyage performance consultancy delivered remotely, complementing onboard surveying attendance.',
    assurance: {
      title: 'Marine Assurance & Vetting Consultancy',
      body: 'Our remote consultancy model enables clients to access professional marine expertise through secure document reviews, digital assessments, online technical meetings, structured questionnaires and evidence-based reporting, without the need for routine physical attendance onboard vessels.',
      tags: ['SIRE 2.0', 'CDI', 'TMSA', 'OCIMF', 'CAPA'],
      link: '/services/assurance-vetting',
    },
    performance: {
      title: 'Voyage Performance & Operational Efficiency',
      body: 'Through remote data analysis, technical document reviews and performance reporting, ZEMS enables clients to access professional maritime expertise without the routine requirement for physical attendance onboard vessels.',
      chartLabel: 'Illustrative',
      link: '/services/voyage-performance',
    },
  },
  ceoNote: {
    eyebrow: '08 · From our CEO',
    leadSentence: 'We recognise that trust is earned through performance.',
    restParagraph:
      'Accordingly, we remain committed to honouring our professional obligations, conducting business ethically, maintaining transparency and delivering services in accordance with applicable local and international regulations, recognised industry standards and agreed contractual requirements.',
    attribution: 'Chief Executive Officer, ZEMS',
    cta: 'Read the full message',
  },
  cta: {
    title: 'Need a surveyor, or a second opinion?',
    body: 'Zenith Maritime Solutions: Professional Expertise. Global Maritime Reach.',
    primaryLabel: 'Request a surveyor',
    secondaryLabel: 'Email our team',
  },
}
