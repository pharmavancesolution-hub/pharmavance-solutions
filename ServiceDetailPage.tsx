import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Check, ChevronDown, BookOpen } from 'lucide-react';
import { getServiceBySlugs } from '../data/servicesData';
import { SITE_CONFIG } from '../data/siteConfig';
import SeoHead from '../components/SeoHead';
import Breadcrumb from '../components/Breadcrumb';
import SafeImage from '../components/SafeImage';
import Gamp5Diagram from '../components/Gamp5Diagram';
import EnquiryForm from '../components/EnquiryForm';
import NotFoundPage from './NotFoundPage';

export default function ServiceDetailPage() {
  const { categorySlug, serviceSlug } = useParams<{
    categorySlug: string;
    serviceSlug: string;
  }>();

  const match =
    categorySlug && serviceSlug ? getServiceBySlugs(categorySlug, serviceSlug) : undefined;

  if (!match) {
    return <NotFoundPage />;
  }

  const { category, service } = match;
  const siblings = category.services.filter((s) => s.slug !== service.slug);

  return (
    <>
      <SeoHead
        title={service.seoTitle}
        description={service.seoDescription}
        canonicalPath={`/services/${category.slug}/${service.slug}`}
        serviceName={service.title}
        faqs={service.faqs}
      />

      {/* 1. Premium Animated Hero Section */}
      <section className="relative overflow-hidden bg-[#06172D] py-16 text-white lg:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-20 h-96 w-96 rounded-full bg-[#117F75]/20 blur-3xl"
        />
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7 pv-reveal">
            <Breadcrumb
              tone="dark"
              items={[
                { label: 'Home', to: '/' },
                { label: 'Services', to: '/service-catalogue' },
                { label: category.title, to: `/services/${category.slug}` },
                { label: service.shortTitle },
              ]}
            />
            <p className="text-xs font-medium text-[#C9AD70]">{category.title}</p>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              {service.title}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80">
              {service.heroSummary}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#service-enquiry"
                className="inline-flex items-center gap-2 rounded-lg bg-[#55C8B4] px-5 py-2.5 text-sm font-semibold text-[#06172D] transition-colors hover:bg-white whitespace-nowrap"
              >
                Request Service Enquiry
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                to={`/services/${category.slug}`}
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[#55C8B4] whitespace-nowrap"
              >
                All {category.shortTitle} Services
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-[4/3] overflow-hidden rounded-xl border border-white/10 bg-[#0C2342]">
              <SafeImage
                src={service.image}
                alt={service.title}
                className="h-full w-full object-cover"
                fallbackLabel={service.title}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Layout */}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="space-y-14 lg:col-span-8">
            {/* 2. Service Introduction */}
            <section id="introduction">
              <p className="text-xs font-medium text-[#117F75]">01 · Introduction</p>
              <h2 className="mt-1.5 font-display text-2xl font-bold text-[#06172D]">
                Service Introduction
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#06172D]/80">{service.intro}</p>
            </section>

            {/* 3. What the Service Means */}
            <section id="meaning" className="border-t border-[#E2E8EE] pt-10">
              <p className="text-xs font-medium text-[#117F75]">02 · Core Concept</p>
              <h2 className="mt-1.5 font-display text-2xl font-bold text-[#06172D]">
                What {service.shortTitle} Means
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#06172D]/80">
                {service.whatItMeans}
              </p>
            </section>

            {/* 4. Why It Is Important */}
            <section id="importance" className="border-t border-[#E2E8EE] pt-10">
              <p className="text-xs font-medium text-[#117F75]">03 · Operational Rationale</p>
              <h2 className="mt-1.5 font-display text-2xl font-bold text-[#06172D]">
                Why It Is Important
              </h2>
              <ul className="mt-5 space-y-3">
                {service.whyImportant.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm leading-relaxed text-[#06172D]/80">
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-[#117F75]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* 5. Applicable Guidelines & Regulatory References */}
            <section id="guidelines" className="border-t border-[#E2E8EE] pt-10">
              <p className="text-xs font-medium text-[#117F75]">04 · Regulatory Context</p>
              <h2 className="mt-1.5 font-display text-2xl font-bold text-[#06172D]">
                Applicable Guidelines &amp; References
              </h2>
              <div className="mt-5 rounded-xl border border-[#E2E8EE] bg-[#F5F8FA] p-6">
                <ul className="space-y-3 text-sm text-[#06172D]/85">
                  {service.guidelines.map((g) => (
                    <li key={g} className="flex items-start gap-2.5">
                      <BookOpen
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#8A6D2F]"
                        aria-hidden="true"
                      />
                      <span>{g}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 border-t border-[#E2E8EE] pt-3 text-xs leading-relaxed text-[#06172D]/60">
                  Reference frameworks listed above are indicative educational guidance. Current
                  regulatory editions and market-specific obligations are confirmed with the
                  client prior to work.
                </p>
              </div>
            </section>

            {/* Interactive GAMP 5 Lifecycle Diagram (CSV services) */}
            {service.showGamp5Diagram && (
              <section id="gamp5-lifecycle" className="border-t border-[#E2E8EE] pt-10">
                <Gamp5Diagram />
              </section>
            )}

            {/* 6. Our Methodology & Workflow */}
            <section id="methodology" className="border-t border-[#E2E8EE] pt-10">
              <p className="text-xs font-medium text-[#117F75]">05 · Execution Sequence</p>
              <h2 className="mt-1.5 font-display text-2xl font-bold text-[#06172D]">
                Our Methodology &amp; Workflow
              </h2>
              <div className="mt-6 space-y-4">
                {service.methodology.map((step) => (
                  <div
                    key={step.step}
                    className="flex gap-4 rounded-xl border border-[#E2E8EE] bg-white p-5"
                  >
                    <div className="font-mono text-sm font-semibold text-[#117F75] tabular-nums">
                      {step.step}
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-[#06172D]">{step.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#06172D]/75">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 7. Documentation & Deliverables */}
            <section id="deliverables" className="border-t border-[#E2E8EE] pt-10">
              <p className="text-xs font-medium text-[#117F75]">06 · Expected Outputs</p>
              <h2 className="mt-1.5 font-display text-2xl font-bold text-[#06172D]">
                Documentation &amp; Deliverables
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {service.deliverables.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 rounded-lg border border-[#E2E8EE] bg-[#F5F8FA]/60 p-4 text-sm text-[#06172D]/85"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#117F75]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* 8. How PharmaVance Solutions Supports Clients */}
            <section id="support" className="border-t border-[#E2E8EE] pt-10">
              <p className="text-xs font-medium text-[#117F75]">07 · Collaboration Model</p>
              <h2 className="mt-1.5 font-display text-2xl font-bold text-[#06172D]">
                How PharmaVance Solutions Supports Clients
              </h2>
              <ul className="mt-5 space-y-3">
                {service.howWeSupport.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[#06172D]/80"
                  >
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-[#8A6D2F]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-xs leading-relaxed text-[#06172D]/60">
                {SITE_CONFIG.scopeDisclaimer}
              </p>
            </section>

            {/* 9. Frequently Asked Questions */}
            <section id="faq" className="border-t border-[#E2E8EE] pt-10">
              <p className="text-xs font-medium text-[#117F75]">08 · Common Questions</p>
              <h2 className="mt-1.5 font-display text-2xl font-bold text-[#06172D]">
                Frequently Asked Questions
              </h2>
              <div className="mt-5 divide-y divide-[#E2E8EE] border-y border-[#E2E8EE]">
                {service.faqs.map((faq) => (
                  <details key={faq.question} className="group py-4">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-[#06172D]">
                      <span>{faq.question}</span>
                      <ChevronDown
                        className="h-4 w-4 shrink-0 text-[#117F75] transition-transform group-open:rotate-180"
                        aria-hidden="true"
                      />
                    </summary>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#06172D]/75">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </section>
          </div>

          {/* Sticky Sidebar Navigation & Related Services */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 space-y-6">
              <div className="rounded-xl border border-[#E2E8EE] bg-[#F5F8FA] p-6">
                <h3 className="text-xs font-semibold text-[#06172D]">On This Page</h3>
                <ul className="mt-3 space-y-2 text-xs text-[#06172D]/75">
                  <li>
                    <a href="#introduction" className="hover:text-[#117F75]">
                      01. Service Introduction
                    </a>
                  </li>
                  <li>
                    <a href="#meaning" className="hover:text-[#117F75]">
                      02. What It Means
                    </a>
                  </li>
                  <li>
                    <a href="#importance" className="hover:text-[#117F75]">
                      03. Why It Is Important
                    </a>
                  </li>
                  <li>
                    <a href="#guidelines" className="hover:text-[#117F75]">
                      04. Applicable Guidelines
                    </a>
                  </li>
                  <li>
                    <a href="#methodology" className="hover:text-[#117F75]">
                      05. Methodology &amp; Workflow
                    </a>
                  </li>
                  <li>
                    <a href="#deliverables" className="hover:text-[#117F75]">
                      06. Documentation &amp; Deliverables
                    </a>
                  </li>
                  <li>
                    <a href="#support" className="hover:text-[#117F75]">
                      07. How PharmaVance Supports
                    </a>
                  </li>
                  <li>
                    <a href="#faq" className="hover:text-[#117F75]">
                      08. Frequently Asked Questions
                    </a>
                  </li>
                  <li>
                    <a href="#service-enquiry" className="hover:text-[#117F75]">
                      09. Contact &amp; Enquiry Form
                    </a>
                  </li>
                </ul>
              </div>

              {siblings.length > 0 && (
                <div className="rounded-xl border border-[#E2E8EE] bg-white p-6">
                  <h3 className="text-xs font-semibold text-[#06172D]">
                    Related {category.shortTitle} Services
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {siblings.map((sib) => (
                      <li key={sib.slug}>
                        <Link
                          to={`/services/${category.slug}/${sib.slug}`}
                          className="flex items-center justify-between text-xs text-[#06172D]/75 transition-colors hover:text-[#117F75]"
                        >
                          <span>{sib.shortTitle}</span>
                          <ArrowRight className="h-3 w-3 shrink-0" aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>

      {/* 10. Contact & Enquiry Form */}
      <section id="service-enquiry" className="border-t border-[#E2E8EE] bg-[#F5F8FA] py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#117F75]">09 · Enquiry</p>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#06172D] sm:text-3xl">
              Enquire about {service.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#06172D]/75">
              Share your equipment, facility, system, or document timeline so we can prepare a
              focused scope discussion.
            </p>
            <p className="mt-5 text-xs text-[#06172D]/60">
              Email directly:{' '}
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="font-medium text-[#117F75] hover:underline"
              >
                {SITE_CONFIG.email}
              </a>
            </p>
          </div>
          <div className="lg:col-span-7">
            <EnquiryForm defaultService={`${category.title} — ${service.title}`} />
          </div>
        </div>
      </section>
    </>
  );
}
