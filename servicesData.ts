import { VALIDATION_CATEGORY, CSV_CATEGORY } from './servicesValidationCsv';
import {
  QMS_CATEGORY,
  REGULATORY_CATEGORY,
  ARTWORK_CATEGORY,
  TECHNICAL_DOCS_CATEGORY,
  DIGITAL_EXCEL_CATEGORY,
} from './servicesQmsRegArtDocs';
import type { ServiceCategory, ServiceItem } from './serviceTypes';

export * from './serviceTypes';

/**
 * Primary 6 requested service categories (A–F) + preserved Digital & Excel Solutions (G)
 */
export const SERVICE_CATEGORIES: ServiceCategory[] = [
  VALIDATION_CATEGORY,
  CSV_CATEGORY,
  QMS_CATEGORY,
  REGULATORY_CATEGORY,
  ARTWORK_CATEGORY,
  TECHNICAL_DOCS_CATEGORY,
  DIGITAL_EXCEL_CATEGORY,
];

export const CORE_SIX_CATEGORIES: ServiceCategory[] = SERVICE_CATEGORIES.slice(0, 6);

export const ALL_SERVICES: ServiceItem[] = SERVICE_CATEGORIES.flatMap((c) => c.services);

export const TOTAL_SERVICE_PAGES = ALL_SERVICES.length;

export function getCategoryBySlug(slug: string): ServiceCategory | undefined {
  return SERVICE_CATEGORIES.find((c) => c.slug === slug);
}

export function getServiceBySlugs(
  categorySlug: string,
  serviceSlug: string
): { category: ServiceCategory; service: ServiceItem } | undefined {
  const category = getCategoryBySlug(categorySlug);
  if (!category) return undefined;
  const service = category.services.find((s) => s.slug === serviceSlug);
  if (!service) return undefined;
  return { category, service };
}
