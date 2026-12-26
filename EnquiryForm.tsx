import { useState, type FormEvent } from 'react';
import { Mail, MessageSquare, CheckCircle2, Copy, Check } from 'lucide-react';
import { SERVICE_CATEGORIES } from '../data/servicesData';
import { SITE_CONFIG, buildMailtoLink, buildWhatsAppLink } from '../data/siteConfig';

interface EnquiryFormProps {
  defaultService?: string;
  compact?: boolean;
}

export default function EnquiryForm({ defaultService = '', compact = false }: EnquiryFormProps) {
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(defaultService || 'General Service Enquiry');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const summaryText = [
    `Name: ${name || '-'}`,
    `Organization: ${organization || '-'}`,
    `Email: ${email || '-'}`,
    phone ? `Phone: ${phone}` : null,
    `Service Area: ${service}`,
    '',
    'Project Requirement:',
    message || '-',
  ]
    .filter(Boolean)
    .join('\n');

  const mailtoUrl = buildMailtoLink(`PharmaVance Enquiry – ${service}`, summaryText);
  const waUrl = buildWhatsAppLink(summaryText);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!message.trim()) {
      setError('Please briefly describe your requirement.');
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors inside restricted iframes
    }
  };

  if (submitted) {
    return (
      <div className="rounded-xl border border-[#117F75]/30 bg-[#F5F8FA] p-6 md:p-8">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#117F75]" aria-hidden="true" />
          <div>
            <h3 className="text-lg font-semibold text-[#06172D]">
              Your enquiry summary is ready to send
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#06172D]/75">
              This website sends enquiries directly via email to{' '}
              <span className="font-medium text-[#06172D]">{SITE_CONFIG.email}</span> so your
              project details go straight to our consulting desk.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={mailtoUrl}
                className="inline-flex items-center gap-2 rounded-lg bg-[#06172D] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#117F75]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Open in Email Client
              </a>
              {waUrl && (
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#117F75] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#06172D]"
                >
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  Send via WhatsApp
                </a>
              )}
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2 rounded-lg border border-[#06172D]/15 bg-white px-4 py-2.5 text-sm font-medium text-[#06172D] transition-colors hover:border-[#117F75]"
              >
                {copied ? <Check className="h-4 w-4 text-[#117F75]" /> : <Copy className="h-4 w-4" />}
                {copied ? 'Copied' : 'Copy Message'}
              </button>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="px-3 py-2.5 text-xs font-medium text-[#06172D]/65 hover:text-[#117F75]"
              >
                Edit details
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`rounded-xl border border-[#E2E8EE] bg-white ${compact ? 'p-6' : 'p-6 md:p-8'}`}
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="pv-name" className="block text-xs font-semibold text-[#06172D]">
            Full Name *
          </label>
          <input
            id="pv-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="mt-1.5 w-full rounded-lg border border-[#E2E8EE] bg-[#F5F8FA]/60 px-3.5 py-2.5 text-sm text-[#06172D] placeholder:text-[#06172D]/40 focus:border-[#117F75] focus:bg-white focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="pv-org" className="block text-xs font-semibold text-[#06172D]">
            Organization
          </label>
          <input
            id="pv-org"
            type="text"
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
            placeholder="Company or facility name"
            className="mt-1.5 w-full rounded-lg border border-[#E2E8EE] bg-[#F5F8FA]/60 px-3.5 py-2.5 text-sm text-[#06172D] placeholder:text-[#06172D]/40 focus:border-[#117F75] focus:bg-white focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="pv-email" className="block text-xs font-semibold text-[#06172D]">
            Work Email *
          </label>
          <input
            id="pv-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
            className="mt-1.5 w-full rounded-lg border border-[#E2E8EE] bg-[#F5F8FA]/60 px-3.5 py-2.5 text-sm text-[#06172D] placeholder:text-[#06172D]/40 focus:border-[#117F75] focus:bg-white focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="pv-phone" className="block text-xs font-semibold text-[#06172D]">
            Phone / WhatsApp (optional)
          </label>
          <input
            id="pv-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Include country code"
            className="mt-1.5 w-full rounded-lg border border-[#E2E8EE] bg-[#F5F8FA]/60 px-3.5 py-2.5 text-sm text-[#06172D] placeholder:text-[#06172D]/40 focus:border-[#117F75] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="pv-service" className="block text-xs font-semibold text-[#06172D]">
          Service Requirement
        </label>
        <select
          id="pv-service"
          value={service}
          onChange={(e) => setService(e.target.value)}
          className="mt-1.5 w-full rounded-lg border border-[#E2E8EE] bg-[#F5F8FA]/60 px-3.5 py-2.5 text-sm text-[#06172D] focus:border-[#117F75] focus:bg-white focus:outline-none"
        >
          <option value="General Service Enquiry">General Service Enquiry</option>
          {defaultService && (
            <option value={defaultService}>{defaultService}</option>
          )}
          {SERVICE_CATEGORIES.map((cat) => (
            <optgroup key={cat.slug} label={cat.title}>
              {cat.services.map((srv) => (
                <option key={`${cat.slug}-${srv.slug}`} value={`${cat.title} — ${srv.title}`}>
                  {srv.title}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </div>

      <div className="mt-4">
        <label htmlFor="pv-msg" className="block text-xs font-semibold text-[#06172D]">
          Project Scope &amp; Target Timeline *
        </label>
        <textarea
          id="pv-msg"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Briefly share your equipment, system, document scope, or target schedule..."
          className="mt-1.5 w-full rounded-lg border border-[#E2E8EE] bg-[#F5F8FA]/60 px-3.5 py-2.5 text-sm text-[#06172D] placeholder:text-[#06172D]/40 focus:border-[#117F75] focus:bg-white focus:outline-none"
        />
      </div>

      {error && (
        <p role="alert" className="mt-3 text-xs font-medium text-red-700">
          {error}
        </p>
      )}

      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#06172D] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#117F75]"
        >
          Prepare Enquiry
        </button>
        <div className="text-xs text-[#06172D]/60">
          Direct email:{' '}
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="font-medium text-[#117F75] hover:underline"
          >
            {SITE_CONFIG.email}
          </a>
        </div>
      </div>

      {!SITE_CONFIG.whatsappNumber && (
        <p className="mt-3 text-[11px] text-[#06172D]/50">
          WhatsApp quick-chat link activates automatically once an official business number is
          added in site configuration.
        </p>
      )}
    </form>
  );
}
