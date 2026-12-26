import { SERVICE_CATEGORIES, CORE_SIX_CATEGORIES } from './servicesData';

export { CORE_SIX_CATEGORIES };
export const DIGITAL_EXCEL_CATEGORY_EXPORT = SERVICE_CATEGORIES.find(
  (c) => c.slug === 'digital-excel-solutions'
)!;
