export const MEDIA = {
  heroCleanroom: '/src/assets/images/pharma_cleanroom_hero_1797963964782.jpg',
  validationLab: '/src/assets/images/validation_lab_equipment_1797963966861.jpg',
  csvWorkstation: '/src/assets/images/csv_control_workstation_1797963967629.jpg',
  qmsDocs: '/src/assets/images/qms_quality_documentation_1797963966768.jpg',
  packagingArtwork: '/src/assets/images/regulatory_packaging_artwork_1797963967488.jpg',
  hvacUtility: '/src/assets/images/hvac_utility_engineering_1797963967513.jpg',
  logo: '/src/assets/logo.png',
} as const;

export const SITE_CONFIG = {
  brandName: 'PharmaVance Solutions',
  brandUpper: 'PHARMAVANCE',
  brandSub: 'SOLUTIONS',
  tagline: 'Quality. Safety. Excellence.',
  email: 'pharmavancesolution@gmail.com',
  // Leave blank until an official WhatsApp business number is confirmed by the owner.
  // Never hardcode an invented phone number.
  whatsappNumber: '',
  domain: 'https://pharmavance-solutions.pharmavancesolution.workers.dev',
  scopeDisclaimer:
    'PharmaVance provides consulting, documentation and project-support services as agreed in writing. Regulatory submissions, statutory approvals, certification, testing, instrument operation and final quality-unit decisions remain subject to the client’s authorization, qualified personnel, applicable laws and competent authorities. No approval or compliance outcome is guaranteed.',
  educationalDisclaimer:
    'These introductory articles and service descriptions are general educational information, not regulatory or legal advice. Always verify current requirements and obtain appropriate site and quality-unit approval before implementation.',
} as const;

export function buildMailtoLink(subject: string, body?: string): string {
  const params = new URLSearchParams();
  params.set('subject', subject);
  if (body) params.set('body', body);
  return `mailto:${SITE_CONFIG.email}?${params.toString().replace(/\+/g, '%20')}`;
}

export function buildWhatsAppLink(message: string): string | null {
  const cleaned = SITE_CONFIG.whatsappNumber.replace(/[^\d]/g, '');
  if (!cleaned) return null;
  return `https://wa.me/${cleaned}?text=${encodeURIComponent(message)}`;
}
