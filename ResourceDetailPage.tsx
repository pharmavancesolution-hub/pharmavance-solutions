import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { RESOURCE_ARTICLES } from '../data/resourcesData';
import { SITE_CONFIG } from '../data/siteConfig';
import SeoHead from '../components/SeoHead';
import Breadcrumb from '../components/Breadcrumb';
import SafeImage from '../components/SafeImage';
import NotFoundPage from './NotFoundPage';

export default function ResourceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const article = RESOURCE_ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    return <NotFoundPage />;
  }

  const others = RESOURCE_ARTICLES.filter((a) => a.slug !== article.slug);

  return (
    <>
      <SeoHead
        title={`${article.title} | PharmaVance Solutions`}
        description={article.summary}
        canonicalPath={`/resources/${article.slug}`}
      />

      <section className="bg-[#06172D] py-16 text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            tone="dark"
            items={[
              { label: 'Home', to: '/' },
              { label: 'Resources', to: '/#resources' },
              { label: article.category },
            ]}
          />
          <div className="flex items-center gap-2 text-xs text-[#C9AD70]">
            <span>{article.category}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
          </div>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {article.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-white/80">{article.summary}</p>
        </div>
      </section>

      <article className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-10 aspect-[16/9] overflow-hidden rounded-xl border border-[#E2E8EE]">
          <SafeImage
            src={article.image}
            alt={article.title}
            className="h-full w-full object-cover"
            fallbackLabel={article.title}
          />
        </div>

        <div className="space-y-10">
          {article.sections.map((sec) => (
            <section key={sec.heading}>
              <h2 className="font-display text-2xl font-bold text-[#06172D]">{sec.heading}</h2>
              {sec.paragraphs.map((p) => (
                <p
                  key={p}
                  className="mt-3 text-base leading-relaxed text-[#06172D]/80"
                >
                  {p}
                </p>
              ))}
              {sec.bullets && (
                <ul className="mt-4 space-y-2.5">
                  {sec.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#06172D]/80"
                    >
                      <Check
                        className="mt-1 h-4 w-4 shrink-0 text-[#117F75]"
                        aria-hidden="true"
                      />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        <div className="mt-12 rounded-xl border border-[#E2E8EE] bg-[#F5F8FA] p-6">
          <p className="text-xs leading-relaxed text-[#06172D]/70">
            {SITE_CONFIG.educationalDisclaimer}
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              to={article.relatedServicePath}
              className="inline-flex items-center gap-2 rounded-lg bg-[#06172D] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#117F75]"
            >
              {article.relatedServiceLabel}
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <Link
              to="/#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-[#06172D]/15 bg-white px-5 py-2.5 text-xs font-semibold text-[#06172D] hover:border-[#117F75]"
            >
              Discuss a requirement
            </Link>
          </div>
        </div>

        <div className="mt-14 border-t border-[#E2E8EE] pt-10">
          <h3 className="font-display text-lg font-bold text-[#06172D]">
            More Technical Resources
          </h3>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {others.map((o) => (
              <Link
                key={o.slug}
                to={`/resources/${o.slug}`}
                className="rounded-xl border border-[#E2E8EE] p-5 transition-colors hover:border-[#117F75]"
              >
                <div className="text-xs text-[#117F75]">{o.category}</div>
                <div className="mt-1 font-display text-base font-semibold text-[#06172D]">
                  {o.title}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </article>
    </>
  );
}
