/**
 * Complete ZEMS division & service data model (42 services across 3 divisions).
 *
 * Built word for word from src/content/source/:
 * - home-and-division-1.md (Division 1: 20 services + Additional Capabilities)
 * - division-2-assurance-vetting.md (Division 2: 12 services, deliverables, disclaimer, closing line)
 * - division-3-voyage-performance.md (Division 3: 10 services, data inputs, deliverables, commitment, closing line)
 *
 * Only the 20 one-line descriptions on Division 1 carry `draft: true` because
 * they are not present in the source document.
 */

const toSlug = (str) =>
  str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

export const DIVISIONS = [
  {
    id: 'surveying-inspection',
    number: '01',
    name: 'Marine Surveying & Inspection',
    shortName: 'Surveying & Inspection',
    strap: 'Marine Surveying | Vessel Inspection | Cargo Assessment',
    mode: 'onboard',
    modeLabel: 'ONBOARD',
    accent: 'gold',
    summary:
      'Zenith Maritime Solutions offers a broad portfolio of marine surveying and inspection services, delivered through experienced Master Mariners, Chief Engineers and industry associates.',
    intro: [
      'Zenith Maritime Solutions offers a broad portfolio of marine surveying and inspection services, including:',
    ],
    services: [
      {
        name: 'Port Captain Services',
        description:
          'Onboard cargo operation oversight, stowage coordination and port turnaround supervision.',
      },
      {
        name: 'Port Engineer Services',
        description:
          'Technical attendance supporting machinery repairs, dry-docking and maintenance supervision.',
      },
      {
        name: 'Vessel Condition Surveys',
        description:
          'Structured evaluation of hull, deck, machinery, safety equipment and overall vessel condition.',
      },
      {
        name: 'Cargo Condition Surveys',
        description:
          'Independent inspection of cargo condition prior to loading, during handling or upon discharge.',
      },
      {
        name: 'Pre-Purchase Inspections',
        description:
          'Detailed technical assessment of vessels prior to acquisition or sale decisions.',
      },
      {
        name: 'Vessel Vetting Inspections',
        description:
          'Onboard assessment aligned with industry vetting standards and charterer expectations.',
      },
      {
        name: 'On-Hire and Off-Hire Surveys',
        description:
          'Condition and bunker documentation at vessel delivery and redelivery under charter.',
      },
      {
        name: 'Bunker Surveys',
        description:
          'Measurement and verification of fuel quantities onboard during bunkering or charter events.',
      },
      {
        name: 'Bunker Detective Surveys',
        description:
          'Investigative bunker quantity verification to address suspected discrepancies or shortages.',
      },
      {
        name: 'Draught Surveys',
        description:
          'Calculation of bulk cargo loaded or discharged using vessel displacement readings.',
      },
      {
        name: 'Hatch Cleanliness Surveys',
        description:
          'Visual inspection of cargo holds and hatches confirming readiness for intended cargoes.',
      },
      {
        name: 'Cargo Tank Cleanliness Surveys',
        description:
          'Inspection and verification of tank cleanliness prior to loading liquid cargoes.',
      },
      {
        name: 'Marine Casualty and Incident Investigations',
        description:
          'Independent factual attendance following collisions, groundings, fires or operational incidents.',
      },
      {
        name: 'Hull and Machinery Damage Inspections',
        description:
          'Assessment of physical damage extent, repair scope and potential contributing factors.',
      },
      {
        name: 'ISM and ISPS Audits and Inspections',
        description:
          'Assessment of vessel safety management and security compliance against applicable codes.',
      },
      {
        name: 'Container Inspections',
        description:
          'Condition, structural integrity and cargo stowage inspection for containerised shipments.',
      },
      {
        name: 'Non-Exclusive Marine Surveys',
        description:
          'Independent assignment-based surveys conducted outside exclusive retainer arrangements.',
      },
      {
        name: 'P&I Correspondent and Survey Support Services',
        description:
          'Prompt local attendance, factual reporting and evidence gathering supporting P&I interests.',
      },
      {
        name: 'Pre-Port State Control (Pre-PSC) Inspections',
        description:
          'Proactive readiness inspections identifying potential deficiencies ahead of PSC visits.',
      },
      {
        name: 'Marine Warranty Survey Support Services',
        description:
          'Technical support verifying critical marine operations, lashing and voyage arrangements.',
      },
    ].map((item, i) => {
      const n = String(i + 1).padStart(2, '0')
      return {
        id: `d1-${n}`,
        slug: toSlug(item.name),
        number: n,
        name: item.name,
        description: item.description,
        draft: true,
      }
    }),
    additionalCapabilities: [
      'In addition to the above, we undertake cargo damage assessments, vessel damage surveys, marine casualty investigations and technical inspections relating to cargo operations, transportation, handling and storage.',
      'Our services can be tailored to the specific requirements of individual assignments, including the assessment of vessel condition, cargo integrity, operational deficiencies, damage extent and potential contributing factors.',
    ],
    dataInputs: [],
    deliverables: [],
    disclaimer: '',
    closingLine: 'Zenith Maritime Solutions: Professional Expertise. Global Maritime Reach.',
  },
  {
    id: 'assurance-vetting',
    number: '02',
    name: 'Marine Assurance & Vetting Consultancy',
    shortName: 'Assurance & Vetting',
    strap: 'Remote Marine Assurance | Vetting Readiness | Technical Advisory',
    mode: 'remote',
    modeLabel: 'REMOTE',
    accent: 'teal',
    summary:
      'Zenith Maritime Solutions provides specialist remote marine assurance, vessel vetting consultancy and technical advisory services to shipowners, ship managers, tanker operators, charterers and other maritime stakeholders.',
    intro: [
      'Zenith Maritime Solutions provides specialist remote marine assurance, vessel vetting consultancy and technical advisory services to shipowners, ship managers, tanker operators, charterers and other maritime stakeholders.',
      'Leveraging extensive maritime operational experience and professional expertise in tanker operations, marine assurance, vessel inspections, vetting and safety management systems, we support clients in assessing operational standards, identifying potential compliance gaps and improving vessel inspection readiness.',
      'Our remote consultancy model enables clients to access professional marine expertise through secure document reviews, digital assessments, online technical meetings, structured questionnaires and evidence-based reporting, without the need for routine physical attendance onboard vessels.',
      'Our objective is to help maritime operators strengthen operational performance, improve inspection preparedness, address identified deficiencies and maintain alignment with applicable industry standards and charterer expectations.',
    ],
    howItWorks: [
      {
        step: '01',
        title: 'Secure document reviews',
        body: 'Vessel records, procedures and inspection histories reviewed confidentially.',
      },
      {
        step: '02',
        title: 'Digital assessments',
        body: 'Structured questionnaires and gap analysis against applicable expectations.',
      },
      {
        step: '03',
        title: 'Online technical meetings',
        body: 'Crew preparation guidance and online briefing sessions.',
      },
      {
        step: '04',
        title: 'Evidence-based reporting',
        body: 'Actionable reports and corrective action plans without routine onboard attendance.',
      },
    ],
    services: [
      {
        name: 'SIRE 2.0 Inspection Readiness',
        points: [
          'Pre-inspection documentation review.',
          'SIRE 2.0 questionnaire and evidence preparation.',
          'Gap analysis against applicable inspection expectations.',
          'Review of previous inspection observations.',
          'Assessment of corrective and preventive actions.',
          'Crew preparation guidance and online briefing sessions.',
        ],
      },
      {
        name: 'CDI Inspection Readiness',
        points: [
          'CDI inspection preparation and documentation review.',
          'Assessment of relevant operational and safety procedures.',
          'Identification of potential compliance gaps.',
          'Review of previous inspection findings.',
          'Corrective action planning and follow-up support.',
        ],
      },
      {
        name: 'TMSA Assessment & Gap Analysis',
        points: [
          'Review of the Tanker Management and Self Assessment framework.',
          'Assessment of available management system documentation.',
          'Gap analysis against applicable TMSA elements and expectations.',
          'Identification of improvement opportunities.',
          'Development of structured improvement and action plans.',
        ],
      },
      {
        name: 'OCIMF & Vessel Vetting Consultancy',
        points: [
          'Vessel vetting readiness assessments.',
          'Review of vessel inspection history.',
          'Analysis of recurring inspection observations.',
          'Assessment of operator and vessel performance indicators.',
          'Technical recommendations to improve vetting outcomes.',
        ],
      },
      {
        name: 'Charterer & Oil Major Vetting Support',
        points: [
          'Review of charterer and oil major requirements.',
          'Assessment of vessel documentation and operational readiness.',
          'Identification of potential vetting concerns.',
          'Support in preparing technical responses to observations.',
          'Guidance on maintaining inspection readiness.',
        ],
      },
      {
        name: 'Vessel Operational Risk Assessments',
        points: [
          'Review of operational risk assessments.',
          'Assessment of onboard procedures and risk controls.',
          'Identification of operational and management system gaps.',
          'Review of incident and near-miss trends.',
          'Recommendations for risk mitigation and operational improvements.',
        ],
      },
      {
        name: 'Ship-to-Ship (STS) Operations Assessment',
        points: [
          'Remote review of STS procedures and operational plans.',
          'Assessment of relevant checklists and risk assessments.',
          'Review of personnel responsibilities and operational arrangements.',
          'Assessment of applicable industry guidance and operational controls.',
        ],
      },
      {
        name: 'Mooring Management Consultancy',
        points: [
          'Review of mooring management plans and procedures.',
          'Assessment of mooring risk assessments.',
          'Review of inspection and maintenance records.',
          'Assessment of mooring equipment management arrangements.',
          'Recommendations for improving mooring safety management.',
        ],
      },
      {
        name: 'Navigation & Bridge Management Audits',
        points: [
          'Review of bridge procedures and navigation policies.',
          'Assessment of passage planning arrangements.',
          'Review of navigational incident and near-miss records.',
          'Assessment of bridge team management practices.',
          'Recommendations for navigational safety improvements.',
        ],
      },
      {
        name: 'Tanker Fleet Marine Assurance',
        points: [
          'Remote review of fleet-wide marine operational standards.',
          'Comparative assessment of vessel performance.',
          'Identification of recurring operational deficiencies.',
          'Review of inspection trends and performance indicators.',
          'Development of fleet improvement recommendations.',
        ],
      },
      {
        name: 'Corrective & Preventive Action (CAPA) Consultancy',
        points: [
          'Review of SIRE, CDI and other inspection observations.',
          'Root cause analysis support.',
          'Assessment of proposed corrective actions.',
          'Development of corrective and preventive action plans.',
          'Review of supporting closure evidence.',
        ],
      },
      {
        name: 'Marine Terminal Compatibility Assessment',
        points: [
          'Desktop review of vessel and terminal compatibility information.',
          'Assessment of principal vessel particulars and operational limitations.',
          'Review of terminal requirements and compatibility documentation.',
          'Identification of potential operational concerns.',
          'Technical recommendations for further assessment.',
        ],
      },
    ].map((item, i) => {
      const n = String(i + 1).padStart(2, '0')
      return {
        id: `d2-${n}`,
        slug: toSlug(item.name),
        number: n,
        name: item.name,
        points: item.points,
      }
    }),
    dataInputs: [],
    deliverables: [
      'Marine Assurance Assessment Reports.',
      'SIRE 2.0 and CDI Readiness Reports.',
      'TMSA Gap Analysis Reports.',
      'Vessel Vetting Performance Reviews.',
      'Operational Risk Assessment Reports.',
      'Root Cause Analysis and CAPA Reviews.',
      'Technical Recommendations and Improvement Plans.',
      'Online Management and Crew Briefing Sessions.',
    ],
    disclaimer:
      'Remote consultancy and document-based assessments are advisory services. They do not constitute physical vessel inspections, statutory surveys, formal certification, independent verification of onboard conditions or official SIRE/CDI inspections. Any findings and recommendations are based on the information, documentation and evidence made available by the client. Physical verification, where necessary, will require a separately agreed onboard attendance or inspection arrangement.',
    disclaimerParagraphs: [
      'Remote consultancy and document-based assessments are advisory services. They do not constitute physical vessel inspections, statutory surveys, formal certification, independent verification of onboard conditions or official SIRE/CDI inspections.',
      'Any findings and recommendations are based on the information, documentation and evidence made available by the client. Physical verification, where necessary, will require a separately agreed onboard attendance or inspection arrangement.',
    ],
    closingLine:
      'Zenith Maritime Solutions – Delivering Marine Assurance Expertise Beyond Geographical Boundaries.',
  },
  {
    id: 'voyage-performance',
    number: '03',
    name: 'Voyage Performance & Operational Efficiency Consultancy',
    shortName: 'Voyage Performance',
    strap: 'Optimising Vessel Performance | Controlling Voyage Costs | Improving Operational Efficiency',
    mode: 'remote',
    modeLabel: 'REMOTE',
    accent: 'teal-soft',
    summary:
      'Zenith Maritime Solutions (ZEMS) provides specialist voyage performance consultancy and technical advisory services to shipowners, ship managers, charterers and maritime operators seeking to improve vessel operational efficiency, optimise voyage expenditure and strengthen commercial performance.',
    intro: [
      'Zenith Maritime Solutions (ZEMS) provides specialist voyage performance consultancy and technical advisory services to shipowners, ship managers, charterers and maritime operators seeking to improve vessel operational efficiency, optimise voyage expenditure and strengthen commercial performance.',
      'Drawing upon extensive maritime operational experience and technical knowledge of vessel operations, tanker management, voyage execution and marine performance monitoring, we undertake structured assessments of vessel speed, fuel consumption, voyage economics and operational efficiency.',
      'Our consultancy services are designed to identify performance deviations, assess operational inefficiencies, evaluate voyage expenditure and provide practical recommendations to support informed commercial and operational decision-making.',
      'Through remote data analysis, technical document reviews and performance reporting, ZEMS enables clients to access professional maritime expertise without the routine requirement for physical attendance onboard vessels.',
    ],
    services: [
      {
        name: 'Vessel Speed & Performance Analysis',
        points: [
          'Review of vessel speed and performance against agreed contractual or operational benchmarks.',
          'Assessment of actual versus reported speed and consumption.',
          'Analysis of vessel performance trends.',
          'Identification of potential operational inefficiencies.',
          'Recommendations for performance improvement.',
        ],
      },
      {
        name: 'Bunker Consumption & Fuel Efficiency Analysis',
        points: [
          'Assessment of main engine and auxiliary engine fuel consumption.',
          'Review of actual versus expected bunker consumption.',
          'Analysis of fuel consumption trends using available operational data.',
          'Identification of potential causes of excessive consumption.',
          'Recommendations for improved fuel management and efficiency.',
        ],
      },
      {
        name: 'Voyage Performance Monitoring',
        points: [
          'Review of voyage execution and operational records.',
          'Assessment of passage duration and vessel utilisation.',
          'Monitoring of speed, distance, fuel consumption and voyage progress.',
          'Analysis of deviations from planned voyage performance.',
          'Preparation of voyage performance assessment reports.',
        ],
      },
      {
        name: 'Voyage Cost Analysis & Optimisation',
        points: [
          'Review of voyage-related operational expenditure.',
          'Assessment of bunker costs, port expenses and other voyage-related charges.',
          'Comparative analysis of estimated versus actual voyage costs.',
          'Identification of potential cost-saving opportunities.',
          'Development of recommendations for improved voyage economics.',
        ],
      },
      {
        name: 'Demurrage & Laytime Consultancy',
        points: [
          'Review of charter-party laytime provisions and relevant operational records.',
          'Assessment of Statements of Facts (SOF), Notices of Readiness (NOR) and time sheets.',
          'Analysis of laytime calculations and potential demurrage exposure.',
          'Identification of operational delays and contributing factors.',
          'Technical and documentary support for demurrage assessment.',
        ],
      },
      {
        name: 'Port & Terminal Performance Analysis',
        points: [
          'Assessment of port turnaround times.',
          'Review of vessel waiting time and berth productivity.',
          'Analysis of cargo loading and discharging performance.',
          'Identification of operational bottlenecks.',
          'Recommendations for improved port-call efficiency.',
        ],
      },
      {
        name: 'Charter Party Performance Review',
        points: [
          'Technical review of relevant vessel performance obligations.',
          'Assessment of speed and consumption claims against available contractual provisions.',
          'Review of voyage performance records and supporting evidence.',
          'Identification of potential performance discrepancies.',
          'Technical reporting to support commercial evaluation.',
        ],
      },
      {
        name: 'Weather & Operational Performance Assessment',
        points: [
          'Review of available weather routing and voyage information.',
          'Assessment of weather-related operational impacts.',
          'Analysis of speed and consumption deviations.',
          'Review of relevant sea passage records.',
          'Recommendations for improved voyage planning and performance monitoring.',
        ],
      },
      {
        name: 'Tanker Voyage & Cargo Operations Performance',
        points: [
          'Assessment of tanker voyage operational efficiency.',
          'Review of loading and discharging performance.',
          'Analysis of cargo handling and port turnaround records.',
          'Assessment of operational delays and associated cost implications.',
          'Recommendations for improved tanker operational performance.',
        ],
      },
      {
        name: 'Fleet Performance Benchmarking',
        points: [
          'Comparative assessment of vessel performance across managed fleets.',
          'Analysis of speed, fuel consumption and voyage efficiency indicators.',
          'Identification of recurring performance deviations.',
          'Review of fleet operational trends.',
          'Development of fleet-level performance improvement recommendations.',
        ],
      },
    ].map((item, i) => {
      const n = String(i + 1).padStart(2, '0')
      return {
        id: `d3-${n}`,
        slug: toSlug(item.name),
        number: n,
        name: item.name,
        points: item.points,
      }
    }),
    dataInputs: [
      'Noon Reports and Daily Performance Reports.',
      'Engine and bunker consumption records.',
      'Voyage instructions and passage plans.',
      'Charter-party performance provisions.',
      'AIS-based voyage information.',
      'Statements of Facts and port-call records.',
      'Loading and discharging reports.',
      'Weather and sea-condition information.',
      'Voyage estimates and actual expenditure records.',
    ],
    deliverables: [
      'Vessel Speed & Consumption Analysis Reports.',
      'Voyage Performance Evaluation Reports.',
      'Bunker Consumption & Fuel Efficiency Assessments.',
      'Voyage Cost Analysis Reports.',
      'Laytime & Demurrage Assessment Reports.',
      'Port Performance & Turnaround Analysis.',
      'Charter Party Performance Review Reports.',
      'Fleet Performance Benchmarking Reports.',
      'Operational Efficiency Improvement Recommendations.',
    ],
    commitment: [
      'At Zenith Maritime Solutions, we recognise that vessel performance and voyage economics are fundamental to the commercial success of shipping operations.',
      'Our approach combines practical maritime experience, technical assessment and evidence-based analysis to help clients understand operational performance, identify potential inefficiencies and pursue sustainable improvements.',
    ],
    disclaimer: '',
    closingLine: 'ZEMS – Turning Maritime Operational Data into Performance Insights.',
  },
]

export const ALL_SERVICES = DIVISIONS.flatMap((division) =>
  division.services.map((service) => ({
    ...service,
    divisionId: division.id,
    divisionNumber: division.number,
    divisionName: division.shortName,
    mode: division.mode,
    modeLabel: division.modeLabel,
    accent: division.accent,
    href: `/services/${division.id}#${service.slug}`,
  }))
)
