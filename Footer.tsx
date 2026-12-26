import { Link } from 'react-router-dom';
import { Mail, MessageSquare, ArrowUpRight } from 'lucide-react';
import { SERVICE_CATEGORIES } from '../data/servicesData';
import { RESOURCE_ARTICLES } from '../data/resourcesData';
import { MEDIA, SITE_CONFIG, buildWhatsAppLink } from '../data/siteConfig';

export default function Footer() {
  const year = new Date().getFullYear();
  const waLink = buildWhatsAppLink(
    'Hello PharmaVance Solutions, I would like to discuss a pharmaceutical consulting requirement.'
  );

  return (
    <footer className="bg-[#06172D] text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <img
                src={MEDIA.logo}
                alt="PharmaVance Solutions"
                className="h-11 w-11 rounded-md object-cover border border-white/10"
              />
              <div>
                <div className="font-display text-base font-bold tracking-wide text-white">
                  {SITE_CONFIG.brandUpper} {SITE_CONFIG.brandSub}
                </div>
                <div className="text-xs text-[#C9AD70]">{SITE_CONFIG.tagline}</div>
              </div>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/70">
              Practical consulting and documentation support across pharmaceutical QA, QMS,
              validation, computerized systems, regulatory documentation, and artwork.
            </p>
            <div className="mt-6 flex flex-col gap-2.5 text-sm">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="inline-flex items-center gap-2 text-[#55C8B4] hover:text-white transition-colors"
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                {SITE_CONFIG.email}
              </a>
              {waLink ? (
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-white/80 hover:text-[#55C8B4] transition-colors"
                >
                  <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
                  WhatsApp Enquiry
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : (
                <Link
                  to="/#contact"
                  className="inline-flex items-center gap-2 text-white/75 hover:text-[#55C8B4] transition-colors"
                >
                  <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Start an online enquiry
                </Link>
              )}
            </div>
          </div>

          {/* Service Categories */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-wide text-[#C9AD70]">
              Service Areas
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              {SERVICE_CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    to={`/services/${cat.slug}`}
                    className="transition-colors hover:text-[#55C8B4]"
                  >
                    {cat.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-wide text-[#C9AD70]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              <li>
                <Link to="/" className="transition-colors hover:text-[#55C8B4]">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/service-catalogue" className="transition-colors hover:text-[#55C8B4]">
                  Service Catalogue
                </Link>
              </li>
              <li>
                <Link to="/#methodology" className="transition-colors hover:text-[#55C8B4]">
                  Methodology
                </Link>
              </li>
              <li>
                <Link to="/#about" className="transition-colors hover:text-[#55C8B4]">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/#contact" className="transition-colors hover:text-[#55C8B4]">
                  Contact &amp; Enquiry
                </Link>
              </li>
            </ul>
          </div>

          {/* Technical Resources */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-wide text-[#C9AD70]">
              Technical Resources
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/75">
              {RESOURCE_ARTICLES.map((art) => (
                <li key={art.slug}>
                  <Link
                    to={`/resources/${art.slug}`}
                    className="block leading-snug transition-colors hover:text-[#55C8B4]"
                  >
                    {art.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Scope Disclaimer */}
        <div className="mt-12 border-t border-white/10 pt-8">
          <p className="text-xs leading-relaxed text-white/55">
            <strong className="font-semibold text-white/80">Scope note:</strong>{' '}
            {SITE_CONFIG.scopeDisclaimer}
          </p>
          <div className="mt-6 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/60 sm:flex-row sm:items-center">
            <span>
              © {year} {SITE_CONFIG.brandName}. All rights reserved.
            </span>
            <span>{SITE_CONFIG.tagline}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
