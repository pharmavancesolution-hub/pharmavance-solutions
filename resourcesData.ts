import { MEDIA } from './siteConfig';

export interface ResourceArticle {
  slug: string;
  legacyPath: string;
  category: string;
  title: string;
  summary: string;
  readTime: string;
  image: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  relatedServicePath: string;
  relatedServiceLabel: string;
}

export const RESOURCE_ARTICLES: ResourceArticle[] = [
  {
    slug: 'equipment-qualification-lifecycle',
    legacyPath: '/blog-equipment-qualification.html',
    category: 'Validation · Fundamentals',
    title: 'Understanding the equipment qualification lifecycle',
    summary:
      'Why a planned lifecycle—from requirements and design through qualification and continued review—helps demonstrate that equipment is fit for its intended use.',
    readTime: '5 min read',
    image: MEDIA.validationLab,
    relatedServicePath: '/services/validation-services/equipment-qualification',
    relatedServiceLabel: 'Explore Equipment Qualification',
    sections: [
      {
        heading: 'Why lifecycle qualification matters',
        paragraphs: [
          'Equipment qualification is not a one-time paperwork exercise completed after a machine arrives on the shop floor. In regulated pharmaceutical manufacturing, documented evidence must connect what the process requires with how the equipment is designed, installed, operated, and challenged under routine conditions.',
          'Structuring qualification across connected lifecycle stages reduces late-stage surprises, clarifies acceptance criteria before testing begins, and helps the quality unit make defensible release decisions.',
        ],
      },
      {
        heading: 'Core qualification stages',
        paragraphs: [
          'Depending on equipment complexity and risk, a typical lifecycle moves through the following documented gates:',
        ],
        bullets: [
          'User Requirements Specification (URS): Defines intended use, capacity, utilities, safety, and compliance expectations.',
          'Design Qualification (DQ): Verifies that the proposed design and vendor specifications meet the approved URS.',
          'Installation Qualification (IQ): Confirms physical installation, utilities, instrumentation calibration status, drawings, and manuals.',
          'Operational Qualification (OQ): Challenges controls, alarms, interlocks, and operating ranges against predefined acceptance criteria.',
          'Performance Qualification (PQ): Demonstrates consistent performance under representative or worst-case operating loads.',
        ],
      },
      {
        heading: 'Handling discrepancies and maintaining control',
        paragraphs: [
          'Any unexpected result or deviation observed during execution should be recorded transparently, assessed for product or process impact, and resolved through the site’s approved deviation and change-control procedures before finalizing the summary report.',
          'After initial qualification, ongoing calibration, preventive maintenance, change control, and periodic review keep equipment in a controlled state.',
        ],
      },
    ],
  },
  {
    slug: 'deviation-and-capa',
    legacyPath: '/blog-deviation-capa.html',
    category: 'Quality Systems · QMS',
    title: 'Deviation and CAPA: connecting the investigation to prevention',
    summary:
      'A useful investigation does more than describe what happened. It evaluates impact, identifies causes and checks whether actions are effective.',
    readTime: '5 min read',
    image: MEDIA.qmsDocs,
    relatedServicePath: '/services/qa-qms/capa',
    relatedServiceLabel: 'Explore CAPA Support',
    sections: [
      {
        heading: 'Moving beyond surface-level descriptions',
        paragraphs: [
          'When an unexpected event occurs in a GMP environment, the immediate priority is containment and protection of product quality. However, strong quality systems go further by turning an event report into structured learning rather than simply closing a form.',
        ],
      },
      {
        heading: 'Connecting containment, root cause, and action',
        paragraphs: [
          'An effective deviation-to-CAPA record generally links five sequential elements:',
        ],
        bullets: [
          'Immediate containment and accurate documentation of what occurred, when, and where.',
          'Impact assessment covering affected batches, materials, equipment, validated state, and related records.',
          'Evidence-based root-cause analysis using structured tools (such as 5 Whys or fishbone/Ishikawa diagrams) rather than defaulting to operator error.',
          'Corrective and Preventive Actions (CAPA) assigned to clear owners with realistic target completion dates.',
          'Effectiveness verification confirming whether the implemented actions actually reduced or prevented recurrence.',
        ],
      },
      {
        heading: 'Traceability for inspection readiness',
        paragraphs: [
          'Clear cross-references between deviation numbers, laboratory investigations, change controls, training records, and SOP revisions allow reviewers to trace the complete logic of every decision quickly.',
        ],
      },
    ],
  },
  {
    slug: 'risk-based-csv',
    legacyPath: '/blog-risk-based-csv.html',
    category: 'CSV · Data Integrity',
    title: 'Building a risk-based approach to CSV documentation',
    summary:
      'Computerized system validation should connect intended use, risks, requirements, testing and controlled operation—not just produce a collection of documents.',
    readTime: '6 min read',
    image: MEDIA.csvWorkstation,
    relatedServicePath: '/services/csv/gamp-5',
    relatedServiceLabel: 'Explore GAMP 5 Lifecycle',
    sections: [
      {
        heading: 'Matching effort to patient safety and data integrity risk',
        paragraphs: [
          'Under modern risk-based frameworks such as ISPE GAMP 5, validation effort should scale proportionally to the system’s impact on patient safety, product quality, and data integrity—as well as the system’s novelty and complexity.',
          'Applying identical heavy scripting to a standard off-the-shelf tool and a custom automated manufacturing line wastes engineering time while risking under-testing genuinely critical functions.',
        ],
      },
      {
        heading: 'The connected documentation thread',
        paragraphs: [
          'Rather than drafting isolated documents, each CSV artifact should trace cleanly into the next:',
        ],
        bullets: [
          'Intended Use & URS: Define what the business expects the system to perform and which GxP records it manages.',
          'System Impact & Risk Assessment: Identify critical functions, software category, and data-integrity vulnerabilities (ALCOA+ principles).',
          'Functional Risk Assessment & Traceability Matrix (RTM): Link each requirement and mitigated risk directly to verification tests or procedural controls.',
          'Verification & Evidence Review: Leverage valid supplier documentation where appropriate and execute targeted IQ/OQ/PQ testing for configured or critical features.',
          'Validation Summary Report & Ongoing Control: Summarize outcomes, note open actions, and transition the system into access management, backup/restore, audit-trail review, and change control.',
        ],
      },
    ],
  },
];

export const HOME_METHODOLOGY = [
  {
    step: '01',
    title: 'Understand',
    subtitle: 'Define the requirement',
    description:
      'Discuss the process, equipment or computerized system, applicable procedures, project boundaries, and client expectations before scoping.',
  },
  {
    step: '02',
    title: 'Plan',
    subtitle: 'Build the documentation path',
    description:
      'Agree deliverables, responsibilities, review gates, applicable guidance references, and a risk-based execution sequence.',
  },
  {
    step: '03',
    title: 'Support',
    subtitle: 'Execute and review',
    description:
      'Prepare or review protocols, records, matrices, and checklists while addressing discrepancies transparently with the client team.',
  },
  {
    step: '04',
    title: 'Hand Over',
    subtitle: 'Compile traceable records',
    description:
      'Organize the final review-ready documentation package with clear version history and summary reports for client quality-unit approval.',
  },
] as const;

export const WHY_CHOOSE_ITEMS = [
  {
    title: 'Technical understanding',
    description:
      'Support shaped around pharmaceutical operations, validation principles, quality systems, and applicable regulatory frameworks.',
  },
  {
    title: 'Documentation discipline',
    description:
      'Organized protocols, reports, checklists, and traceability records structured with clear review points and version control.',
  },
  {
    title: 'Practical execution focus',
    description:
      'Recommendations and deliverables tailored to the agreed scope, approved site procedures, and available facility resources.',
  },
  {
    title: 'Transparent collaboration',
    description:
      'Clear scope, responsibilities, timelines, and communication before work begins—without unsupported promises or invented guarantees.',
  },
] as const;

export const INDUSTRIES_SUPPORTED = [
  {
    name: 'Oral Solid & Liquid Formulation',
    detail: 'Tablets, capsules, syrups, suspensions, and packaging operations requiring structured qualification and QMS support.',
  },
  {
    name: 'Sterile & Parenteral Manufacturing',
    detail: 'Aseptic environments, HVAC qualification, sterilization validation, and contamination-control documentation.',
  },
  {
    name: 'API & Bulk Drug Facilities',
    detail: 'Process equipment, utilities, cleaning validation risk assessments, and hold-time study documentation.',
  },
  {
    name: 'Analytical & QC Laboratories',
    detail: 'Laboratory computerized systems, spreadsheet controls, audit-trail review support, and calibration trackers.',
  },
  {
    name: 'Pharmaceutical Warehousing & Distribution',
    detail: 'Cold-chain and ambient warehouse temperature mapping protocols, sensor placement plans, and study reports.',
  },
  {
    name: 'Growing & Startup Pharma Teams',
    detail: 'Foundational SOP frameworks, document registers, licensing checklists, and structured project coordination.',
  },
] as const;

export const HOME_FAQS = [
  {
    question: 'Which pharmaceutical businesses can approach PharmaVance Solutions?',
    answer:
      'Startups, growing manufacturers, and established pharmaceutical businesses can enquire. Suitability and scope are assessed against the specific requirement, site procedures, and available resources.',
  },
  {
    question: 'Can PharmaVance support both documentation and execution activities?',
    answer:
      'Support may include document preparation and review, project planning, execution documentation support, and reporting depending on the agreed written scope. Final ownership, instrument operation, and quality approvals remain with the client.',
  },
  {
    question: 'Do you provide ready-made Excel tools?',
    answer:
      'We discuss purpose-built trackers, registers, and spreadsheet concepts tailored to defined workflows. Intended use, access controls, review requirements, and GxP validation expectations should be established before implementation.',
  },
  {
    question: 'How do regulatory approvals and certifications work?',
    answer:
      'PharmaVance provides consulting, documentation preparation, and coordination support. Statutory submissions, inspections, certifications, and final compliance approvals are determined solely by the competent regulatory authorities and the client’s authorized personnel.',
  },
  {
    question: 'How can we request a quotation or discuss a project?',
    answer:
      'Use our enquiry form on any service page or email pharmavancesolution@gmail.com with your organization, service requirement, expected deliverables, and target timeline.',
  },
] as const;
