import { Link } from 'react-router-dom';
import { Clock, Mail, MapPin, Phone, ShieldAlert, Sparkles } from 'lucide-react';
import { BUSINESS_CONFIG, NAV_LINKS } from '../../config/business';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#06111C]/95 pt-16 pb-10 backdrop-blur-md">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-px w-3/4 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#FF6B00]/60 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Brand */}
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#FFD700]/40 bg-gradient-to-br from-[#FF6B00]/25 to-[#FF2448]/20">
                <Sparkles className="h-4 w-4 text-[#FFD700]" />
              </span>
              <span className="font-[family-name:var(--font-heading)] text-lg font-bold text-white">
                {BUSINESS_CONFIG.brandName}
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-[#A1A1AA]">
              An informational showcase dedicated to festive Indian traditions, curated visual artistry, and responsible fireworks safety awareness.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#FF6B00]/30 bg-[#FF6B00]/10 px-3 py-1 text-xs text-[#FFD700]">
              <ShieldAlert className="h-3.5 w-3.5" />
              <span>Non-Transactional Informational Site</span>
            </div>
          </div>

          {/* Column 2: Quick Navigation */}
          <div>
            <h3 className="mb-4 text-sm font-semibold tracking-wider text-white uppercase">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-[#A1A1AA] transition-colors hover:text-[#FFD700]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/faq" className="text-[#A1A1AA] transition-colors hover:text-[#FFD700]">
                  Frequently Asked Questions
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: General Contact & Hours */}
          <div>
            <h3 className="mb-4 text-sm font-semibold tracking-wider text-white uppercase">
              Store Info (Configurable)
            </h3>
            <ul className="space-y-3 text-sm text-[#A1A1AA]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B00]" />
                <span>
                  {BUSINESS_CONFIG.contact.addressLine1}
                  <br />
                  {BUSINESS_CONFIG.contact.addressLine2}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#FF6B00]" />
                <span>{BUSINESS_CONFIG.contact.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#FF6B00]" />
                <span>{BUSINESS_CONFIG.contact.email}</span>
              </li>
              <li className="flex items-start gap-2.5 pt-1">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#FFD700]" />
                <div className="space-y-1 text-xs">
                  {BUSINESS_CONFIG.contact.openingHours.map((slot) => (
                    <p key={slot.day}>
                      <strong className="text-white/90">{slot.day}:</strong> {slot.hours}
                    </p>
                  ))}
                </div>
              </li>
            </ul>
          </div>

          {/* Column 4: Safety, Legal & Social */}
          <div className="space-y-5">
            <div>
              <h3 className="mb-4 text-sm font-semibold tracking-wider text-white uppercase">
                Safety & Governance
              </h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link to="/safety" className="text-[#A1A1AA] transition hover:text-[#FFD700]">
                    Fireworks Safety Guidelines
                  </Link>
                </li>
                <li>
                  <Link to="/privacy-policy" className="text-[#A1A1AA] transition hover:text-[#FFD700]">
                    Privacy Policy (Draft)
                  </Link>
                </li>
                <li>
                  <Link
                    to="/terms-and-conditions"
                    className="text-[#A1A1AA] transition hover:text-[#FFD700]"
                  >
                    Terms & Conditions (Draft)
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-2.5 text-xs font-semibold tracking-wider text-white/80 uppercase">
                Official Channels
              </h4>
              <div className="flex flex-wrap gap-2">
                {BUSINESS_CONFIG.socials.map((soc) => (
                  <a
                    key={soc.name}
                    href={soc.url}
                    className="rounded-full border border-white/12 bg-white/5 px-3 py-1.5 text-xs text-[#A1A1AA] transition hover:border-[#FFD700]/50 hover:text-[#FFD700]"
                  >
                    {soc.name}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#A1A1AA] sm:flex-row">
          <p>
            © {year} {BUSINESS_CONFIG.brandName}. Configurable Brand Placeholder — Informational Showcase.
          </p>
          <p className="text-center sm:text-right">
            Celebrate responsibly & follow local municipal timings.
          </p>
        </div>
      </div>
    </footer>
  );
}

