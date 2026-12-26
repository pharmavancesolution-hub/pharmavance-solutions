import { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X, ArrowUpRight } from 'lucide-react';
import { SERVICE_CATEGORIES } from '../data/servicesData';
import { MEDIA, SITE_CONFIG } from '../data/siteConfig';

export default function Navbar() {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>('validation-services');
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const location = useLocation();

  useEffect(() => {
    setDropdownOpen(false);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDropdownOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-[#E2E8EE] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand mark (single-line) */}
        <Link
          to="/"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0"
          aria-label="PharmaVance Solutions home"
        >
          <img
            src={MEDIA.logo}
            alt="PharmaVance Solutions logo"
            className="h-9 w-9 rounded-md object-cover bg-[#06172D]"
          />
          <span className="font-display text-base font-bold tracking-tight text-[#06172D] whitespace-nowrap">
            {SITE_CONFIG.brandName}
          </span>
        </Link>

        {/* Zone 2: Concise single-line desktop nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#06172D]/80"
        >
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setDropdownOpen((v) => !v)}
              aria-expanded={dropdownOpen}
              aria-haspopup="true"
              className="flex items-center gap-1 py-2 transition-colors hover:text-[#117F75] whitespace-nowrap shrink-0"
            >
              Services
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-150 ${
                  dropdownOpen ? 'rotate-180 text-[#117F75]' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {dropdownOpen && (
              <div
                role="menu"
                aria-label="Service categories"
                className="absolute left-1/2 top-full z-50 mt-2 w-[92vw] max-w-[920px] -translate-x-1/2 rounded-xl border border-[#E2E8EE] bg-white p-6 shadow-xl"
              >
                <div className="mb-4 flex items-center justify-between border-b border-[#E2E8EE] pb-3">
                  <div>
                    <p className="text-xs font-medium text-[#117F75]">Service Portfolio</p>
                    <p className="text-sm font-semibold text-[#06172D]">
                      Explore dedicated service scopes &amp; lifecycle guides
                    </p>
                  </div>
                  <Link
                    to="/service-catalogue"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#117F75] hover:text-[#06172D] whitespace-nowrap"
                  >
                    Full catalogue
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>

                <div className="grid grid-cols-2 gap-x-6 gap-y-5 lg:grid-cols-3">
                  {SERVICE_CATEGORIES.slice(0, 6).map((cat) => (
                    <div key={cat.slug} className="space-y-2">
                      <Link
                        to={`/services/${cat.slug}`}
                        className="group flex items-baseline justify-between border-b border-[#E2E8EE] pb-1.5"
                      >
                        <span className="text-sm font-semibold text-[#06172D] group-hover:text-[#117F75] transition-colors">
                          {cat.title}
                        </span>
                        <span className="font-mono text-[11px] text-[#06172D]/45">
                          {cat.services.length}
                        </span>
                      </Link>
                      <ul className="space-y-1">
                        {cat.services.slice(0, 5).map((srv) => (
                          <li key={srv.slug}>
                            <Link
                              to={`/services/${cat.slug}/${srv.slug}`}
                              className="block truncate text-xs text-[#06172D]/70 transition-colors hover:text-[#117F75]"
                            >
                              {srv.shortTitle}
                            </Link>
                          </li>
                        ))}
                        {cat.services.length > 5 && (
                          <li>
                            <Link
                              to={`/services/${cat.slug}`}
                              className="block text-xs font-medium text-[#117F75] hover:underline"
                            >
                              View all {cat.services.length} →
                            </Link>
                          </li>
                        )}
                      </ul>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#E2E8EE] pt-3 text-xs">
                  <Link
                    to="/services/digital-excel-solutions"
                    className="font-medium text-[#06172D]/80 hover:text-[#117F75]"
                  >
                    Also preserved: Digital &amp; Excel Solutions →
                  </Link>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="text-[#06172D]/60 hover:text-[#117F75]"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </div>
              </div>
            )}
          </div>

          <Link
            to="/service-catalogue"
            className="py-2 transition-colors hover:text-[#117F75] whitespace-nowrap shrink-0"
          >
            Catalogue
          </Link>
          <Link
            to="/#resources"
            className="py-2 transition-colors hover:text-[#117F75] whitespace-nowrap shrink-0"
          >
            Resources
          </Link>
          <Link
            to="/#about"
            className="py-2 transition-colors hover:text-[#117F75] whitespace-nowrap shrink-0"
          >
            About
          </Link>
        </nav>

        {/* Zone 3: Single primary action + mobile trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/#contact"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-[#06172D] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#117F75] whitespace-nowrap shrink-0"
          >
            Request Enquiry
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2E8EE] text-[#06172D] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="max-h-[80vh] overflow-y-auto border-t border-[#E2E8EE] bg-white px-4 pb-6 pt-4 md:hidden">
          <div className="space-y-1 border-b border-[#E2E8EE] pb-4">
            <Link
              to="/"
              className="block rounded-lg px-3 py-2.5 text-sm font-medium text-[#06172D] hover:bg-[#F5F8FA]"
            >
              Home
            </Link>
            <Link
              to="/service-catalogue"
              className="block rounded-lg px-3 py-2.5 text-sm font-medium text-[#06172D] hover:bg-[#F5F8FA]"
            >
              Service Catalogue
            </Link>
            <Link
              to="/#resources"
              className="block rounded-lg px-3 py-2.5 text-sm font-medium text-[#06172D] hover:bg-[#F5F8FA]"
            >
              Technical Resources
            </Link>
            <Link
              to="/#about"
              className="block rounded-lg px-3 py-2.5 text-sm font-medium text-[#06172D] hover:bg-[#F5F8FA]"
            >
              About PharmaVance
            </Link>
          </div>

          <div className="py-4">
            <p className="px-3 pb-2 text-xs font-medium text-[#117F75]">Service Categories</p>
            <div className="space-y-1">
              {SERVICE_CATEGORIES.map((cat) => {
                const isExp = mobileExpanded === cat.slug;
                return (
                  <div key={cat.slug} className="rounded-lg border border-[#E2E8EE]">
                    <button
                      type="button"
                      onClick={() => setMobileExpanded(isExp ? null : cat.slug)}
                      aria-expanded={isExp}
                      className="flex w-full items-center justify-between px-3 py-2.5 text-left text-sm font-semibold text-[#06172D]"
                    >
                      <span>{cat.title}</span>
                      <ChevronDown
                        className={`h-4 w-4 text-[#06172D]/60 transition-transform ${
                          isExp ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isExp && (
                      <div className="border-t border-[#E2E8EE] bg-[#F5F8FA] px-3 py-2 space-y-1">
                        <Link
                          to={`/services/${cat.slug}`}
                          className="block py-1.5 text-xs font-semibold text-[#117F75]"
                        >
                          Overview: {cat.title} →
                        </Link>
                        {cat.services.map((srv) => (
                          <Link
                            key={srv.slug}
                            to={`/services/${cat.slug}/${srv.slug}`}
                            className="block py-1.5 text-xs text-[#06172D]/80"
                          >
                            {srv.shortTitle}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <Link
            to="/#contact"
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#06172D] px-4 py-3 text-sm font-semibold text-white"
          >
            Request Enquiry
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      )}
    </header>
  );
}
