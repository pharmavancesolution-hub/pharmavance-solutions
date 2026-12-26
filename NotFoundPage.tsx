import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import SeoHead from '../components/SeoHead';

export default function NotFoundPage() {
  return (
    <>
      <SeoHead
        title="Page Not Found | PharmaVance Solutions"
        description="The requested PharmaVance Solutions page could not be found."
      />
      <section className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-28 text-center">
        <p className="font-mono text-sm font-medium text-[#117F75]">404</p>
        <h1 className="mt-2 font-display text-3xl font-bold text-[#06172D]">
          Page not found
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#06172D]/75">
          The page you are looking for may have moved. Browse our service catalogue or return to
          the PharmaVance Solutions homepage.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-lg bg-[#06172D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#117F75]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Home
          </Link>
          <Link
            to="/service-catalogue"
            className="inline-flex items-center gap-2 rounded-lg border border-[#E2E8EE] px-5 py-2.5 text-sm font-semibold text-[#06172D] hover:border-[#117F75]"
          >
            View Service Catalogue
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
