import { MEDIA } from './siteConfig';
import type { ServiceCategory, ServiceItem } from './serviceTypes';

const val = (
  slug: string,
  title: string,
  shortTitle: string,
  heroSummary: string,
  image: string,
  intro: string,
  whatItMeans: string,
  whyImportant: string[],
  guidelines: string[],
  deliverables: string[],
  howWeSupport: string[],
  faqs: { question: string; answer: string }[],
  methodology?: { step: string; title: string; description: string }[]
): ServiceItem => ({
  slug,
  categorySlug: 'validation-services',
  title,
  shortTitle,
  seoTitle: `${title} | Validation Services | PharmaVance Solutions`,
  seoDescription: heroSummary.slice(0, 158),
  heroSummary,
  image,
  intro,
  whatItMeans,
  whyImportant,
  guidelines,
  methodology: methodology ?? [
    {
      step: '01',
      title: 'Scope & Requirement Review',
      description:
        'Review system boundaries, approved URS, P&IDs or drawings, utility interfaces, and site validation procedures.',
    },
    {
      step: '02',
      title: 'Risk Assessment & Planning',
      description:
        'Identify critical parameters, worst-case operating conditions, acceptance criteria, and test strategies proportionate to risk.',
    },
    {
      step: '03',
      title: 'Protocol Development',
      description:
        'Draft structured qualification or validation protocols, data sheets, and discrepancy-recording formats for client review.',
    },
    {
      step: '04',
      title: 'Execution Support & Data Review',
      description:
        'Support agreed documentation execution, review raw records and calibration certificates, and document any deviations.',
    },
    {
      step: '05',
      title: 'Summary Report & Handover',
      description:
        'Compile the final validation summary report, open-action log, and traceable record package for quality-unit approval.',
    },
  ],
  deliverables,
  howWeSupport,
  faqs,
});

const csv = (
  slug: string,
  title: string,
  shortTitle: string,
  heroSummary: string,
  intro: string,
  whatItMeans: string,
  whyImportant: string[],
  guidelines: string[],
  deliverables: string[],
  howWeSupport: string[],
  faqs: { question: string; answer: string }[],
  showGamp5Diagram = true,
  methodology?: { step: string; title: string; description: string }[]
): ServiceItem => ({
  slug,
  categorySlug: 'csv',
  title,
  shortTitle,
  seoTitle: `${title} | Computer System Validation | PharmaVance Solutions`,
  seoDescription: heroSummary.slice(0, 158),
  heroSummary,
  image: MEDIA.csvWorkstation,
  intro,
  whatItMeans,
  whyImportant,
  guidelines,
  showGamp5Diagram,
  methodology: methodology ?? [
    {
      step: '01',
      title: 'Concept & System Assessment',
      description:
        'Confirm intended use, GxP impact, software category under GAMP 5, and data-integrity exposure (ALCOA+ principles).',
    },
    {
      step: '02',
      title: 'Requirements & Risk Analysis',
      description:
        'Develop or review URS, System Risk Assessment, and Functional Risk Assessment to prioritize critical controls.',
    },
    {
      step: '03',
      title: 'Planning & Traceability',
      description:
        'Establish the Validation Plan and Requirements Traceability Matrix (RTM) mapping requirements and risks to verification.',
    },
    {
      step: '04',
      title: 'Verification (IQ / OQ / PQ)',
      description:
        'Leverage valid supplier documentation where justified and execute targeted IQ/OQ/PQ scripts capturing objective evidence.',
    },
    {
      step: '05',
      title: 'Release & Controlled Operation',
      description:
        'Compile the Validation Summary Report and define ongoing access control, backup/restore, audit-trail review, and change control.',
    },
  ],
  deliverables,
  howWeSupport,
  faqs,
});

export const VALIDATION_CATEGORY: ServiceCategory = {
  slug: 'validation-services',
  legacyPaths: ['/validation-qualification.html', '/validation-qualification'],
  code: 'A',
  title: 'Validation Services',
  shortTitle: 'Validation',
  iconKey: 'validation',
  seoTitle: 'Validation & Qualification Services | PharmaVance Solutions',
  seoDescription:
    'Lifecycle-based pharmaceutical qualification and validation documentation support covering Equipment, Process, Cleaning, HVAC, Temperature Mapping, Utilities, Autoclaves, and Hold Time Studies.',
  tagline: 'Lifecycle-based planning and documentation for facilities, utilities, equipment, and processes.',
  summary:
    'Structured DQ, IQ, OQ, PQ, process, cleaning, HVAC, utility, sterilization, temperature mapping, and hold-time documentation tailored to site procedures and risk-based validation principles.',
  image: MEDIA.validationLab,
  highlights: [
    'Equipment DQ / IQ / OQ / PQ documentation',
    'Process & cleaning validation protocols and reports',
    'HVAC, cleanroom utilities, and autoclave validation support',
    'Warehouse and cold-chain temperature mapping & hold-time studies',
  ],
  typicalOutputs: [
    'Validation master-plan inputs',
    'Risk assessments & sampling plans',
    'Qualification & study protocols',
    'Execution records & discrepancy logs',
    'Final summary reports',
  ],
  guidelines: [
    'WHO Technical Report Series on GMP & Validation',
    'ICH Q8, Q9, and Q10 Quality Lifecycle Principles',
    'EU GMP Annex 15 (Qualification and Validation)',
    'US FDA Process Validation Guidance (Stage 1–3)',
    'ISPE Baseline Guide Volume 5 (Commissioning & Qualification)',
    'Applicable national GMP requirements (e.g., revised Schedule M)',
  ],
  services: [
    val(
      'equipment-qualification',
      'Equipment Qualification',
      'Equipment Qualification',
      'End-to-end URS, DQ, IQ, OQ, and PQ documentation demonstrating pharmaceutical manufacturing and laboratory equipment is fit for intended use.',
      MEDIA.validationLab,
      'Equipment qualification provides structured, documented verification that critical production, packaging, and analytical equipment is properly specified, installed, operated, and capable of performing reliably under routine conditions.',
      'A staged lifecycle covering Design Qualification (DQ), Installation Qualification (IQ), Operational Qualification (OQ), and Performance Qualification (PQ) linked back to the approved User Requirements Specification (URS) and risk assessment.',
      [
        'Establishes objective evidence that equipment meets product quality and process requirements.',
        'Confirms calibration status of critical sensors, controllers, alarms, and safety interlocks before production use.',
        'Reduces operational downtime and unexpected discrepancies during routine batch manufacturing.',
        'Provides a clear, traceable baseline for future change control, maintenance, and periodic review.',
      ],
      [
        'EU GMP Annex 15 – Qualification and Validation',
        'WHO Good Manufacturing Practices: Qualification and Validation',
        'ICH Q9 (Quality Risk Management)',
        'ISPE Baseline Guide Vol. 5 – Commissioning and Qualification',
        'ASTM E2500 – Specification, Design, and Verification of Pharmaceutical Manufacturing Systems',
      ],
      [
        'User Requirements Specification (URS) & Impact Assessment support',
        'DQ / IQ / OQ / PQ protocol drafts with predefined acceptance criteria',
        'Execution checklists, calibration verification records, and discrepancy logs',
        'Traceability linking URS points to qualification test steps',
        'Qualification Summary Reports ready for client quality-unit review',
      ],
      [
        'Defining equipment-specific test matrices proportional to process risk and criticality.',
        'Reviewing vendor FAT/SAT documentation to identify leverageable evidence and gaps.',
        'Preparing clear, unambiguous protocols and editable execution sheets aligned to client templates.',
        'Reviewing completed raw data packets, attachments, and deviation narratives prior to approval.',
      ],
      [
        'Can vendor FAT/SAT documents replace IQ or OQ testing?',
        'When verified for completeness, traceability, and calibration status, approved vendor FAT/SAT evidence may be leveraged under a risk-based approach as permitted by site SOPs—without duplicating non-critical checks.',
      ].length
        ? [
            {
              question: 'Can vendor FAT/SAT documents replace IQ or OQ testing?',
              answer:
                'When verified for completeness, accuracy, and instrument calibration status, approved vendor FAT/SAT records may be leveraged under a risk-based approach permitted by site procedures. Final acceptance always rests with the client quality unit.',
            },
            {
              question: 'Is DQ mandatory for existing legacy equipment?',
              answer:
                'For legacy equipment already in operation, sites typically perform a retrospective design/requirement gap assessment against current intended use and GMP expectations rather than creating a backdated DQ.',
            },
            {
              question: 'Who signs off on qualification protocols and reports?',
              answer:
                'Final review, approval, and authorization for GMP use remain exclusively with the client’s designated technical and quality-unit personnel.',
            },
          ]
        : []
    ),
    val(
      'process-validation',
      'Process Validation',
      'Process Validation',
      'Lifecycle process validation documentation spanning Process Design, Process Performance Qualification (PPQ), and Continued Process Verification (CPV).',
      MEDIA.validationLab,
      'Process validation establishes scientific evidence that a pharmaceutical manufacturing process consistently produces product meeting predetermined quality attributes across its operating range.',
      'A three-stage lifecycle—Process Design, Process Performance Qualification (PPQ), and Continued Process Verification (CPV)—connecting formulation knowledge, critical quality attributes (CQAs), critical process parameters (CPPs), and statistical trend review.',
      [
        'Demonstrates reproducible control over yield, assay, content uniformity, dissolution, and other CQAs.',
        'Identifies process variability sources before commercial distribution or post-change release.',
        'Establishes meaningful monitoring plans for routine commercial production under CPV.',
        'Creates structured justification packages for scale-up, site transfer, or major process changes.',
      ],
      [
        'US FDA Guidance for Industry: Process Validation (General Principles and Practices)',
        'EU GMP Annex 15 – Qualification and Validation',
        'ICH Q8 (R2) Pharmaceutical Development & ICH Q9/Q10',
        'WHO Technical Report Series – Guidelines on Process Validation',
      ],
      [
        'Process Validation Master Plan / strategy input document',
        'Risk assessment linking CPPs and critical material attributes (CMAs) to CQAs',
        'PPQ protocol and sampling matrix aligned to batch manufacturing records',
        'Batch data compilation sheets and deviation/OOS cross-reference logs',
        'Process Validation Summary Report and CPV monitoring plan outline',
      ],
      [
        'Translating development reports and MBRs into measurable PPQ protocols and acceptance tables.',
        'Structuring sampling plans covering blend uniformity, compression, coating, or filling intervals.',
        'Reviewing completed batch validation data for completeness, calculation accuracy, and trend consistency.',
        'Drafting CPV plan templates for ongoing quality-review governance.',
      ],
      [
        'Are three consecutive batches always sufficient for PPQ?',
        'Modern lifecycle guidance evaluates statistical confidence and process understanding rather than relying blindly on a fixed batch number. Batch count rationale should be justified in the approved validation protocol.',
      ].length
        ? [
            {
              question: 'Are three consecutive batches always sufficient for PPQ?',
              answer:
                'Modern lifecycle guidance evaluates process knowledge, variability, and risk rather than relying solely on a fixed number of batches. Your approved validation protocol should justify the number of PPQ batches required.',
            },
            {
              question: 'Does PharmaVance perform laboratory analytical testing for PPQ?',
              answer:
                'No. Physical sampling execution and analytical testing are performed by the client’s qualified personnel or authorized laboratories. We support documentation, protocol drafting, data review, and reporting.',
            },
          ]
        : []
    ),
    val(
      'cleaning-validation',
      'Cleaning Validation',
      'Cleaning Validation',
      'Risk-based cleaning validation strategy, worst-case matrix, swab/rinse sampling documentation, residue limit calculations, and study reporting.',
      MEDIA.validationLab,
      'Cleaning validation documents that approved equipment cleaning procedures consistently reduce active pharmaceutical ingredient (API), detergent, and microbial residues below scientifically justified limits.',
      'A structured lifecycle evaluating product toxicity/health-based exposure limits (PDE/ADE), solubility, cleanability, equipment train sharing, worst-case product selection, recovery studies, and ongoing verification.',
      [
        'Prevents cross-contamination between shared manufacturing lines and campaigns.',
        'Substantiates cleaning hold times (dirty hold time and clean hold time) with objective evidence.',
        'Aligns residue acceptance criteria with toxicological risk rather than outdated arbitrary limits alone.',
        'Ensures analytical swab and rinse sampling methods accurately recover residues from contact surfaces.',
      ],
      [
        'EU GMP Annex 15 – Cleaning Validation section',
        'EMA Guideline on setting health-based exposure limits (HBEL / PDE)',
        'WHO Technical Report Series on Cleaning Validation',
        'ICH Q9 Quality Risk Management',
        'PIC/S Recommendations on Validation Master Plan & Cleaning Validation',
      ],
      [
        'Product matrix and worst-case grouping assessment',
        'Maximum Allowable Carryover (MACO) calculation worksheets (subject to client toxicology inputs)',
        'Sampling location maps (hard-to-clean swab and final rinse points)',
        'Cleaning Validation protocol, analytical recovery study outline, and execution forms',
        'Cleaning Validation Summary Report and continued verification checklist',
      ],
      [
        'Organizing shared-equipment matrices covering APIs, excipients, cleaning agents, and surface areas.',
        'Structuring clear MACO calculation sheets for technical review by client QA and toxicology specialists.',
        'Defining repeatable swab/rinse diagrams and visual cleanliness inspection criteria.',
        'Reviewing completed execution packages and drafting summary conclusions with open-action tracking.',
      ],
      [
        {
          question: 'Can cleaning validation rely solely on visual inspection?',
          answer:
            'Visual cleanliness is a necessary routine check, but it is typically supplemented by analytical residue testing (swab and/or rinse) and microbiological assessment as justified by risk and product potency.',
        },
        {
          question: 'Who provides PDE or ADE toxicology values?',
          answer:
            'Qualified toxicologists or client-approved toxicological monographs must provide official PDE/ADE values. We structure the grouping matrix and carryover worksheets using those approved inputs.',
        },
      ]
    ),
    val(
      'hvac-qualification',
      'HVAC Qualification',
      'HVAC Qualification',
      'Cleanroom HVAC and air-handling qualification documentation covering airflow, air changes, pressure differentials, HEPA integrity, recovery, and particle counts.',
      MEDIA.hvacUtility,
      'HVAC systems maintain temperature, relative humidity, airborne particulate cleanliness, and room pressurization cascades essential to pharmaceutical manufacturing integrity.',
      'Qualification of Air Handling Units (AHUs), ductwork, filtration trains, and classified cleanrooms across at-rest and in-operation states verifying environmental control parameters consistently meet design specifications.',
      [
        'Protects exposed drug products from airborne particulate and microbial contamination.',
        'Verifies directional airflow and pressure cascades prevent cross-contamination between adjacent zones.',
        'Confirms HEPA filter integrity and cleanroom recovery times after simulated particle challenges.',
        'Establishes seasonal baseline records for routine environmental monitoring and requalification.',
      ],
      [
        'ISO 14644-1, 14644-2, and 14644-3 (Cleanrooms and associated controlled environments)',
        'EU GMP Annex 1 (Manufacture of Sterile Medicinal Products, where applicable)',
        'WHO Technical Report Series on HVAC Systems for Non-Sterile / Sterile Products',
        'ISPE Baseline Guide Vol. 2 / Vol. 3 (Oral Solid / Sterile Facilities)',
      ],
      [
        'HVAC DQ / IQ / OQ / PQ documentation packages',
        'Room zoning, pressure cascade, and air-change rate verification checklists',
        'HEPA integrity (PAO/DOP), airflow visualization (smoke study), and recovery test record templates',
        'Non-viable particle count and temperature/RH summary tables',
        'Requalification schedules and final summary reports',
      ],
      [
        'Mapping cleanroom drawings and AHU zoning into testable qualification protocols.',
        'Preparing structured field sheets for velocity, ACPH, differential pressure, filter leak, and recovery tests.',
        'Reviewing third-party testing vendor reports for calibration traceability, calculation accuracy, and completeness.',
        'Compiling consolidated HVAC qualification reports highlighting deviations and remediation steps.',
      ],
      [
        {
          question: 'Does PharmaVance physically perform PAO leak tests or particle counting?',
          answer:
            'No. Physical cleanroom testing requires calibrated instruments operated by qualified testing personnel or approved third-party agencies. We provide protocol design, test-matrix planning, documentation support, and independent record review.',
        },
        {
          question: 'How often should HVAC requalification be planned?',
          answer:
            'Requalification frequency depends on room classification (e.g., Grade A/B vs. C/D or CNC), applicable GMP guidance, risk assessment, and site SOPs.',
        },
      ]
    ),
    val(
      'temperature-mapping',
      'Temperature Mapping',
      'Temperature Mapping',
      'Thermal mapping protocols, sensor-placement grids, seasonal study review, and summary reports for pharmaceutical warehouses, cold rooms, incubators, and stability chambers.',
      MEDIA.hvacUtility,
      'Temperature (and humidity) mapping verifies that storage spaces, controlled-temperature chambers, and distribution areas maintain uniform environmental conditions within labeled product storage limits.',
      'A planned multi-point spatial monitoring study—typically run under empty and loaded, as well as door-open and power-failure recovery conditions where applicable—to identify hot spots, cold spots, and routine monitoring sensor locations.',
      [
        'Demonstrates suitability of ambient, cold-chain (2–8°C), freezer, and stability storage areas.',
        'Identifies worst-case hot and cold zones to justify permanent monitoring probe placement.',
        'Evaluates excursion behavior during door openings, loading transitions, and simulated utility interruptions.',
        'Supports Good Distribution Practice (GDP) and shelf-life protection for stored materials.',
      ],
      [
        'WHO Technical Report Series – Temperature Mapping of Storage Areas (TRS 961 Annex 9, Supplement 8)',
        'WHO Technical Report Series – Good Storage and Distribution Practices',
        'EU Guidelines on Good Distribution Practice (GDP)',
        'ICH Q1A (R2) Stability Testing storage tolerances (for stability chambers)',
      ],
      [
        'Thermal mapping protocol with 3D/grid sensor-placement rationale and schematic',
        'Data-logger calibration verification register (pre- and post-study)',
        'Raw data review sheets including Mean Kinetic Temperature (MKT) notes where applicable',
        'Hot-spot / cold-spot identification charts and excursion assessment notes',
        'Final Temperature Mapping Summary Report and permanent monitoring recommendation',
      ],
      [
        'Designing rational sensor layouts accounting for airflow vents, racking heights, doors, and exterior walls.',
        'Drafting empty/loaded, door-open, and recovery challenge criteria tailored to facility SOPs.',
        'Auditing logged thermal CSV/PDF datasets, logger serial traceability, and calculation summaries.',
        'Preparing clear visual summary reports documenting seasonal comparisons and recommended routine probe locations.',
      ],
      [
        {
          question: 'Should mapping be repeated in different seasons?',
          answer:
            'For warehouses and ambient storage zones affected by external climate variation, risk-based GDP guidance typically recommends studying representative seasonal extremes (such as peak summer and winter).',
        },
        {
          question: 'What is included in logger calibration verification?',
          answer:
            'Pre- and post-study calibration certificates traceable to recognized standards are checked to verify measurement accuracy throughout the study duration.',
        },
      ]
    ),
    val(
      'utility-qualification',
      'Utility Qualification',
      'Utility Qualification',
      'Qualification documentation for critical pharmaceutical utilities including Purified Water (PW), WFI, Pure Steam, and Compressed Air / Nitrogen systems.',
      MEDIA.hvacUtility,
      'Critical utilities directly or indirectly contact pharmaceutical products, equipment surfaces, or cleanroom environments and must consistently meet defined chemical, physical, and microbiological quality specifications.',
      'A structured qualification lifecycle covering P&ID verification, material-of-construction checks, slope/dead-leg reviews, passivation/sanitization records, instrumentation calibration, and three-phase sampling documentation (where applicable to water systems).',
      [
        'Confirms utilities operate reliably without introducing chemical, particulate, or microbial contamination.',
        'Verifies critical engineering controls such as loop velocity, temperature hold, return pressure, and drainability.',
        'Documents weld inspection, passivation, surface finish, and instrument calibration traceability.',
        'Establishes baseline trend data before placing the utility into routine GMP production.',
      ],
      [
        'WHO Technical Report Series – Water for Pharmaceutical Use',
        'ISPE Baseline Guide Vol. 4 – Water and Steam Systems',
        'EU GMP Annex 15 – Qualification and Validation',
        'Applicable Pharmacopeial monographs (USP / EP / IP) as selected by the client',
      ],
      [
        'Critical utility DQ / IQ / OQ / PQ documentation packages',
        'P&ID walkdown checklists and dead-leg / slope verification records',
        'Instrumentation calibration and weld/passivation dossier review logs',
        'Phase 1 / Phase 2 / Phase 3 water sampling plan outlines and trend tables',
        'Utility Qualification Summary Report',
      ],
      [
        'Aligning utility protocols to site P&IDs, design dossiers, and chosen pharmacopeial quality limits.',
        'Reviewing vendor turnover packages (weld logs, boroscopy records, mill certificates, roughness logs) for gaps.',
        'Structuring multi-phase water/gas sampling schedules and data-review spreadsheets.',
        'Compiling consolidated qualification summaries noting deviations, sanitization events, and control limits.',
      ],
      [
        {
          question: 'Does qualification cover pure steam and compressed gases too?',
          answer:
            'Yes. We structure qualification documentation for PW, WFI, clean/pure steam (dryness, superheat, non-condensable gases documentation), and compressed air/nitrogen (oil, dew point, particulate, microbial sampling plans).',
        },
        {
          question: 'Do you sign off on water system release for GMP manufacturing?',
          answer:
            'No. Final release of any critical utility for product manufacturing rests solely with the client’s quality unit after reviewing approved sampling and analytical results.',
        },
      ]
    ),
    val(
      'autoclave-validation',
      'Autoclave Validation',
      'Autoclave Validation',
      'Steam sterilization and autoclave validation documentation covering chamber mapping, heat distribution, heat penetration, F0 calculations, and biological indicator records.',
      MEDIA.validationLab,
      'Autoclaves and steam sterilizers rely on precise combinations of saturated steam, temperature, pressure, and exposure time to achieve reproducible sterilization or decontamination cycles.',
      'Lifecycle qualification and cycle validation including leak-rate tests, Bowie-Dick tests (porous loads), empty-chamber heat distribution, loaded-chamber heat penetration, worst-case load configurations, F0 evaluation notes, and biological indicator (BI) challenge documentation.',
      [
        'Demonstrates cold-spot temperatures achieve required lethality across defined load patterns.',
        'Confirms air removal, vacuum integrity, and steam penetration in porous, liquid, or hard-goods loads.',
        'Provides defensible evidence connecting thermocouple probes, F0 summaries, and BI sterility results.',
        'Establishes validated loading diagrams and routine cycle-monitoring parameters.',
      ],
      [
        'ISO 17665 (Sterilization of health care products — Moist heat)',
        'EN 285 (Steam sterilizers — Large sterilizers, where applicable)',
        'EU GMP Annex 1 (Sterile products sterilization principles)',
        'WHO GMP guidelines on sterilization validation',
      ],
      [
        'Autoclave IQ / OQ / PQ documentation package',
        'Load-pattern configuration diagrams and thermocouple placement maps',
        'Empty-chamber distribution and loaded penetration protocol templates',
        'Biological indicator placement, incubation, and reconciliation log templates',
        'Sterilization Validation Summary Report and periodic requalification checklist',
      ],
      [
        'Structuring cycle-specific protocols separating porous, wrapped tools, glassware, media, or terminal loads.',
        'Reviewing logger calibration certificates, leak-test printouts, Bowie-Dick sheets, and cycle graphs.',
        'Checking F0 summary calculations and documenting cold-spot rationale clearly.',
        'Organizing BI traceability and final quality-unit review dossiers.',
      ],
      [
        {
          question: 'Why are both heat distribution and heat penetration studies used?',
          answer:
            'Heat distribution evaluates temperature uniformity of the empty chamber (revealing structural cold spots), while heat penetration confirms steam reaches the innermost coldest points inside the actual loaded items.',
        },
        {
          question: 'Does PharmaVance supply biological indicators or run sterilization cycles?',
          answer:
            'No. Cycle execution, thermocouple placement, and BI incubation/testing must be performed by qualified site or laboratory personnel. We prepare and review the validation documentation.',
        },
      ]
    ),
    val(
      'hold-time-studies',
      'Hold Time Studies',
      'Hold Time Studies',
      'Risk-based hold-time study protocols, sampling schedules, analytical & microbial evaluation summaries, and final reports for raw materials, intermediates, and bulk products.',
      MEDIA.validationLab,
      'Hold-time studies verify that materials, intermediates, bulk formulations, or cleaned equipment can be held for specified maximum durations under defined storage conditions without adversely affecting quality.',
      'A planned protocol-driven evaluation assessing chemical stability, physical characteristics (such as moisture, viscosity, segregation, or appearance), and microbiological quality at defined time intervals representing actual or worst-case holding periods.',
      [
        'Prevents unverified delays between manufacturing stages from silently degrading product quality.',
        'Defines defensible maximum holding windows inside Batch Manufacturing Records (BMRs) and SOPs.',
        'Supports flexible production scheduling and equipment utilization without ad-hoc deviations.',
        'Integrates container-closure type, headspace, temperature, and humidity exposure into the evaluation.',
      ],
      [
        'WHO Technical Report Series – General Guidance on Hold-Time Studies (TRS 992 Annex 4)',
        'ICH Q9 Quality Risk Management',
        'Applicable GMP guidelines on intermediate and bulk storage control',
      ],
      [
        'Hold-time risk assessment and stage selection matrix',
        'Hold-time study protocol covering containers, storage conditions, and sampling points',
        'Sample collection, chain-of-custody, and test-result compilation sheets',
        'Deviation and trend-review documentation template',
        'Hold-Time Study Summary Report defining proposed limits for client approval',
      ],
      [
        'Mapping process flow diagrams to identify vulnerable waiting points between unit operations.',
        'Defining representative sampling time points (e.g., T0, intermediate, and worst-case end-point) aligned to container geometry.',
        'Reviewing completed chemical, physical, and microbiological test reports for completeness and acceptance conformance.',
        'Drafting concise final reports justifying approved hold-time windows for incorporation into BMRs.',
      ],
      [
        {
          question: 'Which manufacturing stages typically require hold-time studies?',
          answer:
            'Common stages include dispensed raw materials, granulated blends, lubricated blends, uncoated/coated tablets prior to packing, bulk liquids/ointments before filling, and cleaned/dirty equipment hold durations.',
        },
        {
          question: 'Can hold-time studies be conducted on production batches?',
          answer:
            'Yes, hold-time studies are frequently conducted using full-scale production batches or representative pilot-scale quantities under justified worst-case storage conditions, subject to client QA protocol approval.',
        },
      ]
    ),
  ],
};

export const CSV_CATEGORY: ServiceCategory = {
  slug: 'csv',
  legacyPaths: ['/csv.html'],
  code: 'B',
  title: 'Computer System Validation',
  shortTitle: 'CSV & GAMP 5',
  iconKey: 'csv',
  seoTitle: 'Computerized System Validation (CSV) & GAMP 5 | PharmaVance Solutions',
  seoDescription:
    'Risk-based Computer System Validation (CSV) documentation aligned with ISPE GAMP 5 covering URS, Risk Assessment, FRA, RTM, Validation Plan, IQ/OQ/PQ, VSR, and Audit Trail Review.',
  tagline: 'Risk-based computerized-system lifecycle documentation anchored in GAMP 5 and ALCOA+ data integrity.',
  summary:
    'Connected lifecycle documentation linking intended use, software category, risk assessment, requirements traceability, verification evidence, validation summary reports, and ongoing audit-trail controls.',
  image: MEDIA.csvWorkstation,
  highlights: [
    'GAMP 5 risk-based lifecycle documentation sequence',
    'URS, System & Functional Risk Assessments, and RTM',
    'Validation Plan, IQ/OQ/PQ scripts, and Validation Summary Reports',
    'Audit-trail review, backup/restore, and data-integrity control support',
  ],
  typicalOutputs: [
    'URS & GxP impact assessment',
    'Risk & Functional Risk Assessments',
    'Requirements Traceability Matrix (RTM)',
    'Validation Plan & IQ/OQ/PQ test scripts',
    'Validation Summary Report & SOP inputs',
  ],
  guidelines: [
    'ISPE GAMP 5 (Second Edition) – Risk-Based Approach to Compliant GxP Computerized Systems',
    'EU GMP Annex 11 – Computerised Systems',
    'US FDA 21 CFR Part 11 – Electronic Records; Electronic Signatures',
    'WHO Technical Report Series – Data Integrity Guidelines (ALCOA+)',
    'PIC/S PI 041 – Good Practices for Data Management and Integrity',
  ],
  services: [
    csv(
      'overview',
      'CSV Overview',
      'CSV Overview',
      'An integrated overview of Computerized System Validation (CSV) connecting intended use, risk management, testing evidence, and controlled GxP operation.',
      'Computerized System Validation ensures that software, laboratory instruments, automation systems (PLC/SCADA/HMI), and enterprise applications consistently perform as intended while safeguarding product quality and electronic record integrity.',
      'A structured lifecycle process—not an isolated pile of scripts—that documents why a system is used, what risks it poses to patient safety or data integrity, how those risks are mitigated, and how verification evidence proves ongoing fitness for use.',
      [
        'Establishes documented confidence that electronic records and signatures remain trustworthy and attributable.',
        'Proportionately focuses verification effort on high-risk GxP functions rather than repetitive low-value scripting.',
        'Connects IT controls, vendor documentation, SOPs, and user training into one coherent package.',
        'Supports inspection readiness for laboratory, manufacturing, and warehouse computerized systems.',
      ],
      [
        'ISPE GAMP 5 (Second Edition)',
        'EU GMP Annex 11 – Computerised Systems',
        'US FDA 21 CFR Part 11',
        'WHO Guideline on Data Integrity (ALCOA+)',
        'PIC/S PI 041 Data Management & Integrity Guidance',
      ],
      [
        'System Inventory & GxP / Part 11 / Annex 11 Impact Assessment',
        'Software categorization rationale (GAMP 5 Categories 1, 3, 4, 5)',
        'Complete connected documentation roadmap (VP → URS → RA/FRA → RTM → IQ/OQ/PQ → VSR)',
        'Data-integrity control checklist (access, audit trail, backup/restore, time sync)',
      ],
      [
        'Mapping system scope, interfaces, and electronic record flows before drafting validation documents.',
        'Structuring the exact GAMP 5 artifact set needed for the system’s software category and risk tier.',
        'Reviewing existing legacy system documentation to plan proportionate gap remediation.',
        'Coordinating IT, QA, system owner, and vendor documentation reviews into clear approval milestones.',
      ],
      [
        {
          question: 'Which systems typically fall within CSV scope?',
          answer:
            'Any computerized system used to create, modify, store, retrieve, or transmit GxP records or control GMP processes—such as HPLC/GC CDS, balances, PLC/SCADA, LIMS, QMS, ERP, BMS/EMS, and GxP spreadsheets.',
        },
        {
          question: 'Is every computerized system validated to the exact same depth?',
          answer:
            'No. Under GAMP 5, depth of documentation and testing scales with GxP impact, risk to patient safety/data integrity, and software customization category.',
        },
      ]
    ),
    csv(
      'gamp-5',
      'GAMP 5 Lifecycle & Documentation Sequence',
      'GAMP 5',
      'Accurate, practical application of the ISPE GAMP 5 V-Model lifecycle, software categorization, supplier leveraging, and risk-based verification sequence.',
      'ISPE GAMP 5 provides the globally recognized framework for achieving and maintaining compliant GxP computerized systems through critical thinking, lifecycle governance, and scalable risk management.',
      'A V-Model lifecycle linking specification phases on the left directly to verification phases on the right, supported continuously by Quality Risk Management, Change Management, and Data Integrity controls.',
      [
        'Prevents both under-validation of critical risks and wasteful over-documentation of standard software.',
        'Clarifies how GAMP software categories guide validation strategy (Category 1 Infrastructure, Category 3 Non-configured, Category 4 Configured, Category 5 Custom).',
        'Supports appropriate leveraging of qualified supplier testing and documentation without duplicating effort.',
        'Emphasizes continuous operational control—not just initial go-live testing.',
      ],
      [
        'ISPE GAMP 5 Guide (Second Edition): A Risk-Based Approach to Compliant GxP Computerized Systems',
        'ISPE GAMP Good Practice Guides (Data Integrity, Testing, IT Infrastructure)',
        'EU GMP Annex 11 & US FDA 21 CFR Part 11',
        'ICH Q9 Quality Risk Management',
      ],
      [
        'GAMP 5 software category & risk classification justification',
        'Specification-to-verification V-Model deliverable matrix',
        'Supplier assessment questionnaire / documentation review checklist',
        'Connected URS → RA/FRA → RTM → Verification → VSR documentation package',
      ],
      [
        'Helping teams classify software accurately and document realistic leveraging of vendor evidence.',
        'Building right-sized lifecycle sequences for off-the-shelf Category 3 instruments, Category 4 configured applications, or Category 5 custom tools.',
        'Maintaining strict bi-directional traceability from User Requirements through Functional/Design Specs to IQ/OQ/PQ tests.',
        'Preparing operational handover checklists for periodic review, patching, backup/restore, and retirement.',
      ],
      [
        {
          question: 'What are the active GAMP 5 software categories?',
          answer:
            'GAMP 5 defines Category 1 (Infrastructure Software), Category 3 (Non-configured Products), Category 4 (Configured Products), and Category 5 (Custom Applications). Note that Category 2 (Firmware) was retired in GAMP 5.',
        },
        {
          question: 'Does GAMP 5 require waterfall-only documentation?',
          answer:
            'No. While the V-Model cleanly illustrates traceability between specifications and verification, GAMP 5 Second Edition explicitly supports iterative, agile, and continuous verification approaches when properly governed and documented.',
        },
      ]
    ),
    csv(
      'urs',
      'User Requirements Specification (URS)',
      'URS',
      'Clear, testable, unambiguous User Requirements Specifications defining intended use, operational functions, data integrity, and compliance expectations.',
      'The URS is the foundational specification in every CSV lifecycle, articulating what the business and regulated process require the computerized system to do before design, configuration, or testing begins.',
      'A uniquely numbered register of functional, performance, interface, security, audit-trail, backup, reporting, and regulatory requirements written from the user’s operational perspective rather than vendor marketing language.',
      [
        'Provides the objective benchmark used to evaluate vendors, verify designs, and build OQ/PQ test cases.',
        'Prevents ambiguous requirements that cause late-stage testing rework or missed GxP controls.',
        'Explicitly captures electronic record, electronic signature, audit-trail, and user-role expectations upfront.',
        'Anchors the left side of the GAMP 5 V-Model and feeds directly into the Requirements Traceability Matrix.',
      ],
      [
        'ISPE GAMP 5 – Specification Management',
        'EU GMP Annex 11 (Clause 4 – Validation / User Requirements)',
        'US FDA 21 CFR Part 11 technical & procedural controls',
        'WHO Data Integrity (ALCOA+) principles',
      ],
      [
        'Uniquely indexed URS document covering operational, technical, and compliance needs',
        'Requirement classification (Mandatory / Desirable; Critical / Non-critical)',
        'Acceptance/testability review comments against vague phrasing',
        'URS-to-Risk Assessment and RTM seeding table',
      ],
      [
        'Facilitating structured workshops with system owners, QC/QA, and IT to capture real operational workflows.',
        'Converting broad statements into specific, measurable, and testable requirement IDs.',
        'Embedding Annex 11 / Part 11 / ALCOA+ requirements (unique IDs, role segregation, audit trails, backup/restore, clock synchronization).',
        'Checking vendor proposals against the URS to expose gaps before procurement or go-live.',
      ],
      [
        {
          question: 'Why must every URS statement have a unique ID?',
          answer:
            'Unique IDs allow unambiguous bi-directional tracing inside the Risk Assessment, Design/Configuration Specifications, Test Scripts, and Requirements Traceability Matrix (RTM).',
        },
        {
          question: 'Should a URS specify how software is coded?',
          answer:
            'Generally no. The URS specifies what the system must accomplish and the constraints it must respect. Technical implementation belongs in Functional and Configuration/Design Specifications.',
        },
      ]
    ),
    csv(
      'risk-assessment',
      'System & Initial Risk Assessment',
      'Risk Assessment',
      'Structured GxP impact and system-level risk assessments grounded in ICH Q9 and GAMP 5 to calibrate validation strategy and oversight.',
      'Initial system-level risk assessment evaluates whether a computerized system affects patient safety, product quality, or data integrity, establishing the overarching validation strategy early in the project.',
      'A documented evaluation of intended use, electronic records generated, regulatory applicability (EU Annex 11 / 21 CFR Part 11), software complexity, and residual impact tier.',
      [
        'Determines whether full CSV, targeted verification, or standard IT qualification is appropriate.',
        'Documents clear rationale for regulatory applicability (e.g., GxP impact, e-records, e-signatures).',
        'Identifies early supplier assessment needs, infrastructure dependencies, and critical interfaces.',
        'Aligns project stakeholders around high-priority risks before writing the Validation Plan.',
      ],
      [
        'ICH Q9 (Quality Risk Management)',
        'ISPE GAMP 5 – Quality Risk Management process',
        'EU GMP Annex 11 (Clause 1 – Risk Management)',
      ],
      [
        'GxP & Electronic Record / Electronic Signature Impact Assessment',
        'System-level Risk Ranking & Rationale worksheet',
        'Initial Data Integrity / ALCOA+ vulnerability screening',
        'Recommended validation approach summary feeding the Validation Plan',
      ],
      [
        'Leading structured impact screenings with QA, IT, and operational stakeholders.',
        'Applying consistent Severity / Probability / Detectability scoring definitions aligned to site QRM SOPs.',
        'Documenting objective justification behind every “Low / Medium / High” risk determination.',
        'Linking high-level system risks directly into the Validation Plan and subsequent Functional Risk Assessment.',
      ],
      [
        {
          question: 'What is the difference between an Initial Risk Assessment and a Functional Risk Assessment?',
          answer:
            'The Initial Risk Assessment evaluates the system as a whole (GxP impact, regulatory scope, software category) to shape the Validation Plan. A Functional Risk Assessment (FRA) drills down into individual URS/functional requirements to determine specific controls and test depth.',
        },
      ]
    ),
    csv(
      'functional-risk-assessment',
      'Functional Risk Assessment (FRA)',
      'Functional Risk Assessment',
      'Requirement-by-requirement FMEA / FRA evaluating failure modes, patient-safety impact, data integrity risks, mitigation controls, and targeted test rigor.',
      'A Functional Risk Assessment examines individual system functions and user requirements to determine how failures could impact product quality, patient safety, or data integrity—and defines proportionate mitigations.',
      'Often formatted using Failure Mode and Effects Analysis (FMEA) principles, the FRA assesses each requirement’s risk level, assigns technical or procedural mitigations (like access control, SOP checks, or dual review), and specifies the required verification rigor.',
      [
        'Directly justifies why high-risk functions receive detailed negative/boundary testing while low-risk UI items receive streamlined checks.',
        'Captures both technical system controls and procedural SOP controls needed to keep residual risk acceptable.',
        'Eliminates subjective guesswork when defining IQ/OQ/PQ test script coverage.',
        'Provides auditors with a transparent, defensible chain of critical thinking.',
      ],
      [
        'ICH Q9 (Quality Risk Management – FMEA principles)',
        'ISPE GAMP 5 Risk Assessment & Control Strategy',
        'EU GMP Annex 11 & WHO Data Integrity Guidance',
      ],
      [
        'Requirement-linked FRA / FMEA workbook aligned to URS IDs',
        'Failure-mode, severity, likelihood, detectability, and RPN/risk-matrix scoring table',
        'Assigned mitigation strategy (Configuration, Testing, SOP, Training)',
        'Residual risk evaluation feeding directly into the RTM and test scripts',
      ],
      [
        'Reviewing every URS item to document realistic failure modes—including data deletion, alteration, calculation errors, and unauthorized access.',
        'Balancing automated technical controls against feasible procedural controls (avoiding paper-only workarounds for high-risk gaps).',
        'Ensuring every mitigated risk traces cleanly to a verification script ID or approved SOP reference.',
      ],
      [
        {
          question: 'When should the Functional Risk Assessment be updated?',
          answer:
            'Whenever requirements change, new software patches or interfaces are introduced, deviations reveal unanticipated failure modes, or periodic reviews identify emerging data-integrity risks.',
        },
      ]
    ),
    csv(
      'traceability-matrix',
      'Requirements Traceability Matrix (RTM)',
      'Traceability Matrix',
      'Bi-directional Requirements Traceability Matrix linking URS IDs, specifications, risk assessments, IQ/OQ/PQ test scripts, and verification outcomes.',
      'The Requirements Traceability Matrix (RTM) serves as the single map proving that every approved requirement and risk mitigation was actually implemented, tested, and verified before system release.',
      'A structured cross-reference matrix connecting User Requirements, Functional/Configuration Specifications, Risk Assessment IDs, Test Script/Step IDs, Execution Status, Deviations, and final Verification Evidence.',
      [
        'Immediately highlights orphan requirements with no test coverage or obsolete tests with no requirement.',
        'Accelerates quality-unit review and regulatory audit walkthroughs across complex systems.',
        'Simplifies impact analysis during future software upgrades, patches, or change controls.',
        'Substantiates completeness inside the Validation Summary Report.',
      ],
      [
        'ISPE GAMP 5 – Traceability across the V-Model',
        'EU GMP Annex 11 (Clause 4.4 – Traceability)',
      ],
      [
        'Bi-directional RTM Excel workbook linking URS ↔ FS/CS ↔ FRA ↔ IQ/OQ/PQ ↔ Deviations',
        'Coverage completeness check highlighting untested or deferred requirements',
        'Change-impact reference column supporting future maintenance',
      ],
      [
        'Constructing clean, formula-validated RTM templates matched to client document ID conventions.',
        'Cross-checking every single requirement ID and test reference to catch missing links before sign-off.',
        'Updating RTM status continuously throughout protocol execution and deviation closure.',
      ],
      [
        {
          question: 'Should the RTM be created at the end of the project?',
          answer:
            'No. Best practice is to initiate the RTM immediately after URS approval as a living document, populating specification, risk, test, and result columns progressively as each lifecycle phase completes.',
        },
      ]
    ),
    csv(
      'validation-plan',
      'Validation Plan (VP)',
      'Validation Plan',
      'Clear CSV Validation Plans defining system scope, GAMP 5 strategy, roles and responsibilities, deliverables, acceptance criteria, and change governance.',
      'The Validation Plan is the governing roadmap for a computerized system validation project, aligning technical, IT, QA, vendor, and business stakeholders before execution starts.',
      'A concise, controlled document establishing what is in scope and out of scope, the software’s GAMP 5 category, required lifecycle deliverables, testing strategy, deviation handling, and release criteria.',
      [
        'Prevents scope creep, unclear ownership, and misaligned expectations between QA, IT, and vendors.',
        'Establishes clear rules for leveraging supplier documentation and handling test discrepancies.',
        'Defines objective go-live acceptance gates and post-validation operational controls.',
        'Provides auditors with a concise executive guide to the entire validation package.',
      ],
      [
        'ISPE GAMP 5 – Validation Planning',
        'EU GMP Annex 11 – Validation & Lifecycle Governance',
      ],
      [
        'System Validation Plan (VP) draft tailored to risk tier and GAMP 5 category',
        'Roles and responsibilities matrix (System Owner, QA, IT, Validation, Vendor)',
        'Deliverables checklist, sequence schedule, and acceptance criteria',
        'Deviation-management, documentation-control, and training plan sections',
      ],
      [
        'Synthesizing intended use, system category, and risk assessment outputs into a clear right-sized plan.',
        'Defining practical test-leveraging criteria for vendor IQ/OQ documentation.',
        'Establishing realistic review stages and deliverable dependencies aligned to project timelines.',
      ],
      [
        {
          question: 'When is a standalone Validation Plan needed versus referencing a VMP?',
          answer:
            'Complex, high-impact, or custom systems typically warrant a dedicated Validation Plan. Simple low-risk Category 3 tools may use a streamlined Validation Plan or be governed under an umbrella Validation Master Plan as defined by site SOPs.',
        },
      ]
    ),
    csv(
      'iq-oq-pq',
      'CSV IQ / OQ / PQ Protocols & Test Scripts',
      'IQ/OQ/PQ',
      'Structured Installation, Operational, and Performance Qualification protocols and objective test scripts for computerized systems, automation, and GxP software.',
      'IQ, OQ, and PQ verify that a computerized system is properly installed, operates as configured against functional requirements, and performs reliably in actual end-to-end business workflows.',
      'Risk-based verification protocols specifying prerequisites, test environment, step-by-step instructions, expected results, pass/fail criteria, objective evidence capture (screenshots/printouts), and discrepancy handling.',
      [
        'Generates attributable, verifiable evidence that critical functions and security controls operate correctly.',
        'Includes negative and boundary testing (e.g., unauthorized access attempts, invalid entries, lockout rules) for high-risk functions.',
        'Confirms audit trails, electronic signatures, calculations, interfaces, and backup/restore work before go-live.',
        'Verifies end-to-end workflows using realistic user roles and representative operational scenarios in PQ.',
      ],
      [
        'ISPE GAMP 5 – Verification & Testing',
        'ISPE GAMP Good Practice Guide: Testing GxP Systems',
        'EU GMP Annex 11 & US FDA 21 CFR Part 11',
      ],
      [
        'Installation Qualification (IQ) scripts covering hardware, software, versions, patches, and infrastructure',
        'Operational Qualification (OQ) scripts covering roles, security, audit trail, workflows, alarms, calculations, and backup/restore',
        'Performance Qualification (PQ) scripts covering real-world end-to-end user processes',
        'Evidence-attachment index, screenshot labeling guide, and test-incident log',
      ],
      [
        'Writing crisp, unambiguous test scripts directly traceable to URS, Configuration Specs, and FRA items.',
        'Incorporating ALCOA+ checks (uneditable audit trails, timestamp accuracy, unique credentials, print/export fidelity).',
        'Reviewing executed test scripts, screenshots, timestamps, signatures, and incident closures for completeness.',
      ],
      [
        {
          question: 'Should screenshots be included for every test step?',
          answer:
            'Objective evidence should match the risk and nature of the step—especially for critical calculations, security rejections, audit-trail entries, electronic signatures, and error messages—with clear attribution showing who captured it, date/time, and step ID.',
        },
      ]
    ),
    csv(
      'validation-summary-report',
      'Validation Summary Report (VSR)',
      'Validation Summary Report',
      'Executive Validation Summary Reports synthesizing scope, test outcomes, RTM completeness, deviation closures, and operational readiness for QA release.',
      'The Validation Summary Report (VSR) is the capstone document concluding a validation phase, demonstrating whether the computerized system met all predefined acceptance criteria and is ready for controlled GxP release.',
      'A concise, evidence-backed summary reviewing planned versus executed deliverables, total scripts passed/failed, open deviations or limitations, RTM traceability completeness, and required operational controls (SOPs, training, backup, audit-trail review).',
      [
        'Gives the quality unit and system owner a single clear basis for authorizing production go-live.',
        'Documents transparent disposition of any deviations, deferred items, or residual limitations.',
        'Confirms transition into steady-state governance (change control, access review, periodic review).',
        'Provides inspectors with a fast executive entry point into the complete validation dossier.',
      ],
      [
        'ISPE GAMP 5 – Release for Use & Reporting',
        'EU GMP Annex 11 – Lifecycle Documentation',
      ],
      [
        'Validation Summary Report (VSR) summarizing IQ/OQ/PQ execution outcomes',
        'Deviation / incident summary and closure-status table',
        'Open-action / limitation register with target dates and owners',
        'Go-live readiness checklist confirming SOPs, training, backup, and periodic-review assignment',
      ],
      [
        'Reconciling final counts across the Validation Plan, RTM, executed scripts, and incident logs to prevent contradictions.',
        'Drafting clear, factual conclusions stating operational boundaries without overstating compliance.',
        'Confirming all handover items (admin access transfer, backup testing, audit-trail SOPs) are visibly tracked.',
      ],
      [
        {
          question: 'Can a system go live with open minor deviations?',
          answer:
            'Subject to site SOPs and quality-unit risk assessment, non-critical open items may be tracked with documented workarounds, risk rationale, owners, and completion deadlines inside the VSR. Critical data-integrity or patient-safety failures must be resolved prior to release.',
        },
      ]
    ),
    csv(
      'audit-trail-review',
      'Audit Trail Review Support',
      'Audit Trail Review',
      'Risk-based audit-trail review checklists, SOP structures, frequency matrices, and periodic review documentation supporting ALCOA+ data integrity.',
      'Computerized system audit trails capture who created, modified, deleted, or approved electronic records, when it happened, and why—providing essential transparency for regulated decision-making.',
      'A structured procedural and review framework defining which systems require audit-trail review, what critical events to inspect, how often reviews occur, who conducts them independently, and how anomalies are escalated.',
      [
        'Detects unauthorized changes, repeated re-integrations, backdating, aborted runs, or abnormal deletions early.',
        'Demonstrates active operational oversight—not merely that an audit trail is switched on.',
        'Strengthens ALCOA+ (Attributable, Legible, Contemporaneous, Original, Accurate + Complete, Consistent, Enduring, Available) compliance.',
        'Clarifies exception-reporting logic so reviewers focus on high-risk actions rather than drowning in routine system noise.',
      ],
      [
        'EU GMP Annex 11 (Clause 9 – Audit Trails)',
        'US FDA 21 CFR Part 11 (§11.10(e))',
        'PIC/S PI 041 – Good Practices for Data Management and Integrity',
        'WHO Guideline on Data Integrity (TRS 1033 Annex 4)',
      ],
      [
        'Audit-trail review applicability & risk-ranking matrix',
        'System-specific audit-trail review SOP and step-by-step checklist templates',
        'Periodic / batch-level review log templates with anomaly escalation paths',
        'Verification test cases confirming audit trails cannot be edited or silently disabled',
      ],
      [
        'Evaluating each GxP application’s native audit-trail capability, timestamps, readability, and export options.',
        'Designing practical review frequencies aligned to batch release cycles or periodic quality reviews.',
        'Creating clear checklists distinguishing routine benign entries from critical data-integrity exceptions.',
        'Training reviewers on documentation discipline and escalation via deviation/CAPA processes.',
      ],
      [
        {
          question: 'Does audit-trail review have to check every single line manually?',
          answer:
            'Risk-based guidance focuses review effort on critical GxP events (deletions, modifications, permission changes, aborted runs, reprocessing, clock changes) using validated filters or review-by-exception tools where available.',
        },
        {
          question: 'Can the system administrator perform the independent audit-trail review?',
          answer:
            'No. Best practice requires segregation of duties: the reviewer should be independent of the person performing the task and should not hold conflicting administrative privileges enabling record alteration.',
        },
      ],
      false
    ),
  ],
};
