import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { getCategoryBySlug, SERVICE_CATEGORIES } from '../data/servicesData';
import SeoHead from '../components/SeoHead';
import Breadcrumb from '../components/Breadcrumb';
import SafeImage from '../components/SafeImage';
import ServiceIcon3D from '../components/ServiceIcon3D';
import Gamp5Diagram from '../components/Gamp5Diagram';
import EnquiryForm from '../components/EnquiryForm';
import NotFoundPage from './NotFoundPage';

export default function CategoryPage() {
  const { categorySlug } = useParams<{ categorySlug: string }>();
  const category = categorySlug ? getCategoryBySlug(categorySlug) : undefined;

  if (!category) {
    return <NotFoundPage />;
  }

  const otherCategories = SERVICE_CATEGORIES.filter((c) => c.slug !== category.slug);

  return (
    <>
      <SeoHead
        title={category.seoTitle}
        description={category.seoDescription}
        canonicalPath={`/services/${category.slug}`}
        serviceName={category.title}
      />

      {/* Category Hero */}
      <section className="relative overflow-hidden bg-[#06172D] py-16 text-white lg:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-0 h-96 w-96 rounded-full bg-[#117F75]/20 blur-3xl"
        />
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <Breadcrumb
              tone="dark"
              items={[
                { label: 'Home', to: '/' },
                { label: 'Services', to: '/service-catalogue' },
                { label: category.title },
              ]}
            />
            <div className="mb-4">
              <ServiceIcon3D iconKey={category.iconKey} tone="dark" />
            </div>
            <p className="text-xs font-medium text-[#C9AD70]">
              Practice Area {category.code} · {category.services.length}{' '}
              {category.services.length === 1 ? 'Dedicated Scope' : 'Dedicated Service Pages'}
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              {category.title}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80">
              {category.tagline}
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="aspect-[4/3] overflow-hidden rounded-xl border border-white/10 bg-[#0C2342]">
              <SafeImage
                src={category.image}
                alt={category.title}
                className="h-full w-full object-cover"
                fallbackLabel={category.title}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Dedicated Sub-Service Cards */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#117F75]">Specialized Service Pages</p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#06172D] sm:text-3xl">
              Explore every {category.shortTitle} scope in detail.
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#06172D]/75">{category.summary}</p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {category.services.map((srv, idx) => (
              <Link
                key={srv.slug}
                to={`/services/${category.slug}/${srv.slug}`}
                className="group flex flex-col rounded-xl border border-[#E2E8EE] bg-[#F5F8FA]/50 p-6 transition-all hover:border-[#117F75]/50 hover:bg-white hover:shadow-md"
              >
                <span className="font-mono text-xs text-[#117F75] tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-[#06172D] group-hover:text-[#117F75] transition-colors">
                  {srv.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#06172D]/75">
                  {srv.heroSummary}
                </p>
                <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#117F75]">
                  Open dedicated page
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive GAMP 5 Lifecycle Diagram on CSV Category */}
      {category.slug === 'csv' && (
        <section className="border-t border-[#E2E8EE] bg-white py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Gamp5Diagram />
          </div>
        </section>
      )}

      {/* Deliverables & Guidelines Summary */}
      <section className="border-t border-[#E2E8EE] bg-[#F5F8FA] py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="rounded-xl border border-[#E2E8EE] bg-white p-6 md:p-8">
            <h2 className="font-display text-xl font-bold text-[#06172D]">
              Typical Deliverables
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#06172D]/80">
              {category.typicalOutputs.map((out) => (
                <li key={out} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#117F75]" aria-hidden="true" />
                  <span>{out}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-[#E2E8EE] bg-white p-6 md:p-8">
            <h2 className="font-display text-xl font-bold text-[#06172D]">
              Applicable Frameworks &amp; References
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#06172D]/80">
              {category.guidelines.map((g) => (
                <li key={g} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#8A6D2F]" aria-hidden="true" />
                  <span>{g}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-[#06172D]/55">
              Applicable editions and authority requirements are confirmed at project scoping.
            </p>
          </div>
        </div>
      </section>

      {/* Enquiry Form */}
      <section id="enquiry" className="border-t border-[#E2E8EE] bg-white py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#117F75]">Project Enquiry</p>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#06172D] sm:text-3xl">
              Discuss your {category.title} requirement.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#06172D]/75">
              Tell us about your site, system, or documentation timeline to start a scoped
              discussion.
            </p>
            <div className="mt-8 border-t border-[#E2E8EE] pt-6">
              <div className="text-xs font-semibold text-[#06172D]">Other Service Areas</div>
              <ul className="mt-3 space-y-2 text-sm">
                {otherCategories.map((c) => (
                  <li key={c.slug}>
                    <Link
                      to={`/services/${c.slug}`}
                      className="inline-flex items-center gap-1.5 text-[#117F75] hover:text-[#06172D]"
                    >
                      {c.title}
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="lg:col-span-7">
            <EnquiryForm defaultService={category.title} />
          </div>
        </div>
      </section>
    </>
  );
}
