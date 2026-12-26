import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SERVICE_CATEGORIES } from '../data/servicesData';
import { SITE_CONFIG } from '../data/siteConfig';
import SeoHead from '../components/SeoHead';
import Breadcrumb from '../components/Breadcrumb';
import ServiceIcon3D from '../components/ServiceIcon3D';

export default function ServiceCataloguePage() {
  const [selectedSlug, setSelectedSlug] = useState<string>('all');

  const visible =
    selectedSlug === 'all'
      ? SERVICE_CATEGORIES
      : SERVICE_CATEGORIES.filter((c) => c.slug === selectedSlug);

  return (
    <>
      <SeoHead
        title="Service Catalogue | PharmaVance Solutions"
        description="Complete catalogue of pharmaceutical QA, QMS, Validation, CSV (GAMP 5), Regulatory Affairs, Artwork, Technical Documentation, and Digital Excel Solutions."
        canonicalPath="/service-catalogue"
      />

      <section className="bg-[#06172D] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            tone="dark"
            items={[{ label: 'Home', to: '/' }, { label: 'Service Catalogue' }]}
          />
          <p className="text-xs font-medium text-[#C9AD70]">{SITE_CONFIG.tagline}</p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Quality-led support. Defined deliverables.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80">
            Explore our complete service catalogue across six core consulting domains plus our
            preserved Digital &amp; Excel Solutions offering. Every scope is agreed individually.
          </p>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Interactive Category Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter service categories"
            className="mb-10 flex flex-wrap gap-2 border-b border-[#E2E8EE] pb-5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedSlug === 'all'}
              onClick={() => setSelectedSlug('all')}
              className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                selectedSlug === 'all'
                  ? 'bg-[#06172D] text-white'
                  : 'bg-[#F5F8FA] text-[#06172D]/75 hover:text-[#06172D]'
              }`}
            >
              All Categories ({SERVICE_CATEGORIES.length})
            </button>
            {SERVICE_CATEGORIES.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                role="tab"
                aria-selected={selectedSlug === cat.slug}
                onClick={() => setSelectedSlug(cat.slug)}
                className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                  selectedSlug === cat.slug
                    ? 'bg-[#06172D] text-white'
                    : 'bg-[#F5F8FA] text-[#06172D]/75 hover:text-[#06172D]'
                }`}
              >
                {cat.shortTitle}
              </button>
            ))}
          </div>

          <div className="space-y-10">
            {visible.map((cat) => (
              <article
                key={cat.slug}
                className="rounded-xl border border-[#E2E8EE] bg-[#F5F8FA]/40 p-6 md:p-8"
              >
                <div className="flex flex-col justify-between gap-6 border-b border-[#E2E8EE] pb-6 md:flex-row md:items-start">
                  <div className="flex items-start gap-4">
                    <ServiceIcon3D iconKey={cat.iconKey} />
                    <div>
                      <p className="font-mono text-xs text-[#117F75]">
                        Category {cat.code} · {cat.services.length}{' '}
                        {cat.services.length === 1 ? 'scope' : 'scopes'}
                      </p>
                      <h2 className="mt-1 font-display text-2xl font-bold text-[#06172D]">
                        {cat.title}
                      </h2>
                      <p className="mt-1.5 max-w-2xl text-sm text-[#06172D]/75">{cat.summary}</p>
                    </div>
                  </div>
                  <Link
                    to={`/services/${cat.slug}`}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#06172D] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#117F75] whitespace-nowrap"
                  >
                    Category overview
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {cat.services.map((srv) => (
                    <Link
                      key={srv.slug}
                      to={`/services/${cat.slug}/${srv.slug}`}
                      className="group flex flex-col justify-between rounded-lg border border-[#E2E8EE] bg-white p-4 transition-colors hover:border-[#117F75]"
                    >
                      <span className="text-sm font-semibold text-[#06172D] group-hover:text-[#117F75]">
                        {srv.shortTitle}
                      </span>
                      <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-[#117F75]">
                        Open guide
                        <ArrowRight className="h-3 w-3" aria-hidden="true" />
                      </span>
                    </Link>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 rounded-xl border border-[#E2E8EE] bg-[#F5F8FA] p-6">
            <p className="text-xs leading-relaxed text-[#06172D]/70">
              <strong className="font-semibold text-[#06172D]">Important scope note:</strong>{' '}
              {SITE_CONFIG.scopeDisclaimer}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
