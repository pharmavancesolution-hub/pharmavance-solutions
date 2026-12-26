import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  tone?: 'dark' | 'light';
}

export default function Breadcrumb({ items, tone = 'dark' }: BreadcrumbProps) {
  const linkColor =
    tone === 'dark'
      ? 'text-white/75 hover:text-[#55C8B4]'
      : 'text-[#06172D]/70 hover:text-[#117F75]';
  const currentColor = tone === 'dark' ? 'text-[#55C8B4]' : 'text-[#06172D]';
  const sepColor = tone === 'dark' ? 'text-white/35' : 'text-[#06172D]/30';

  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="flex items-center gap-1.5">
              {item.to && !isLast ? (
                <Link to={item.to} className={`transition-colors whitespace-nowrap ${linkColor}`}>
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  className={isLast ? currentColor : linkColor}
                >
                  {item.label}
                </span>
              )}
              {!isLast && (
                <ChevronRight className={`h-3.5 w-3.5 shrink-0 ${sepColor}`} aria-hidden="true" />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
