import { FileWarning } from 'lucide-react';
import PageTransition from '../components/effects/PageTransition';
import { BUSINESS_CONFIG } from '../config/business';
import { usePageMeta } from '../hooks/usePageMeta';

const TERMS_SECTIONS = [
  {
    id: 'website-usage',
    title: '1. Website Usage',
    body: `By accessing this website operated for ${BUSINESS_CONFIG.brandName}, you agree to use its informational pages lawfully and respectfully without attempting to disrupt site availability or automated security controls.`,
  },
  {
    id: 'informational-content',
    title: '2. Informational Content',
    body: `All descriptions, visual showcases, and celebration guides on this website are presented strictly for general informational reference. This platform does not offer online sales, e-commerce checkout, pricing commitments, or home delivery.`,
  },
  {
    id: 'intellectual-property',
    title: '3. Intellectual Property',
    body: `Brand names, custom visual layouts, text, and curated imagery remain the property of ${BUSINESS_CONFIG.legal.entityName} or their respective creators and may not be reproduced commercially without prior written consent.`,
  },
  {
    id: 'user-responsibilities',
    title: '4. User Responsibilities',
    body: `Visitors submitting enquiries via the Contact Us page agree to provide accurate contact information and refrain from submitting spam, automated submissions, or unlawful content.`,
  },
  {
    id: 'external-links',
    title: '5. External Links',
    body: `Links to external social channels or map providers are included for convenience. We do not control or endorse third-party websites or their privacy practices.`,
  },
  {
    id: 'safety-disclaimers',
    title: '6. Safety Disclaimers',
    body: `Safety guidelines provided on this site highlight general awareness best practices (such as adult supervision, open-ground usage, and water preparedness). They do not replace official product packaging instructions or emergency medical advice.`,
  },
  {
    id: 'applicable-regulations',
    title: '7. Applicable Regulations',
    body: `Use of fireworks in India is governed by the Explosives Act, Explosives Rules, local municipal orders, and seasonal advisories within ${BUSINESS_CONFIG.legal.jurisdiction}. Users are solely responsible for adhering to current local regulations.`,
  },
];

export default function Terms() {
  usePageMeta({
    title: 'Terms & Conditions (Draft)',
    description: `Draft Terms and Conditions for ${BUSINESS_CONFIG.brandName}, subject to business and legal review.`,
  });

  return (
    <PageTransition>
      <section className="pt-28 pb-24 sm:pt-34">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-start gap-3 rounded-2xl border border-[#FFD700]/40 bg-[#FFD700]/10 p-4 text-sm text-[#FFE999]">
            <FileWarning className="mt-0.5 h-5 w-5 shrink-0 text-[#FFD700]" />
            <div>
              <strong>Draft Legal Notice:</strong> These Terms & Conditions are a draft template requiring formal business and legal review before publication.
            </div>
          </div>

          <h1 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-white sm:text-5xl">
            Terms & Conditions
          </h1>
          <p className="mt-2 text-sm text-[#A1A1AA]">
            Status: {BUSINESS_CONFIG.legal.lastUpdated} • Entity: {BUSINESS_CONFIG.legal.entityName}
          </p>

          <div className="mt-10 grid gap-10 lg:grid-cols-12">
            {/* Sticky Table of Contents */}
            <aside className="lg:col-span-4">
              <div className="glass-card sticky top-28 rounded-2xl p-6">
                <h2 className="mb-4 text-xs font-semibold tracking-widest text-[#FFD700] uppercase">
                  Table of Contents
                </h2>
                <nav aria-label="Terms sections">
                  <ul className="space-y-2.5 text-sm">
                    {TERMS_SECTIONS.map((sec) => (
                      <li key={sec.id}>
                        <a
                          href={`#${sec.id}`}
                          className="block text-[#A1A1AA] transition hover:text-[#FFD700]"
                        >
                          {sec.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>
            </aside>

            {/* Document Body */}
            <div className="space-y-8 lg:col-span-8">
              {TERMS_SECTIONS.map((sec) => (
                <section
                  key={sec.id}
                  id={sec.id}
                  className="scroll-mt-28 rounded-2xl border border-white/10 bg-[#11111B]/70 p-6 sm:p-8"
                >
                  <h2 className="font-[family-name:var(--font-heading)] text-xl font-bold text-white">
                    {sec.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#D4D4D8] sm:text-base">
                    {sec.body}
                  </p>
                </section>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

