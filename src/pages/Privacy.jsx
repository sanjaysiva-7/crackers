import { FileWarning } from 'lucide-react';
import PageTransition from '../components/effects/PageTransition';
import { BUSINESS_CONFIG } from '../config/business';
import { usePageMeta } from '../hooks/usePageMeta';

const PRIVACY_SECTIONS = [
  {
    title: '1. Information Collection',
    body: `This informational showcase does not process online orders, payments, or account registrations. We only receive personal details (such as your name, email address, and enquiry text) when you voluntarily submit them through the General Enquiry Form.`,
  },
  {
    title: '2. Website Analytics',
    body: `Configurable notice: If privacy-friendly website analytics are enabled in production, only aggregated, non-identifying performance and page-visit statistics should be collected to maintain smooth site speed and accessibility.`,
  },
  {
    title: '3. General Enquiry Information',
    body: `Details submitted via the Contact Us form are used solely to respond to informational queries regarding shop hours, location, or safety resources. They are never sold or used for unsolicited marketing.`,
  },
  {
    title: '4. Data Protection',
    body: `${BUSINESS_CONFIG.legal.entityName} should implement reasonable administrative and technical safeguards (including HTTPS transport encryption and restricted inbox access) before deploying this site publicly.`,
  },
  {
    title: '5. Cookies',
    body: `In its default configuration, this frontend application operates without advertising or cross-site tracking cookies. If third-party map embeds or analytics scripts are added later, update this section with an accurate cookie disclosure.`,
  },
  {
    title: '6. User Privacy Rights',
    body: `Visitors may request correction or deletion of any general enquiry correspondence by writing to the official store contact address listed below.`,
  },
  {
    title: '7. Contact Information',
    body: `For privacy questions regarding this website, reach out to ${BUSINESS_CONFIG.brandName} at ${BUSINESS_CONFIG.contact.email} (${BUSINESS_CONFIG.contact.addressLine1}, ${BUSINESS_CONFIG.contact.addressLine2}).`,
  },
];

export default function Privacy() {
  usePageMeta({
    title: 'Privacy Policy (Draft)',
    description: `Draft Privacy Policy for ${BUSINESS_CONFIG.brandName}, requiring review before publication.`,
  });

  return (
    <PageTransition>
      <section className="pt-28 pb-24 sm:pt-34">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-start gap-3 rounded-2xl border border-[#FFD700]/40 bg-[#FFD700]/10 p-4 text-sm text-[#FFE999]">
            <FileWarning className="mt-0.5 h-5 w-5 shrink-0 text-[#FFD700]" />
            <div>
              <strong>Draft Notice:</strong> This Privacy Policy is a configurable template requiring business and legal review prior to public deployment.
            </div>
          </div>

          <h1 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-white sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm text-[#A1A1AA]">
            Status: {BUSINESS_CONFIG.legal.lastUpdated} • Entity: {BUSINESS_CONFIG.legal.entityName}
          </p>

          <div className="mt-10 space-y-8 border-t border-white/10 pt-8">
            {PRIVACY_SECTIONS.map((sec) => (
              <section key={sec.title} className="space-y-2.5">
                <h2 className="font-[family-name:var(--font-heading)] text-xl font-semibold text-white">
                  {sec.title}
                </h2>
                <p className="text-sm leading-relaxed text-[#D4D4D8] sm:text-base">{sec.body}</p>
              </section>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

