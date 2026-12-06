import { useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
  Share2,
} from 'lucide-react';
import PageTransition from '../components/effects/PageTransition';
import ParticleBackground from '../components/effects/ParticleBackground';
import ScrollReveal from '../components/effects/ScrollReveal';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { BUSINESS_CONFIG } from '../config/business';
import { usePageMeta } from '../hooks/usePageMeta';

const RATE_LIMIT_MS = 30000;

export default function Contact() {
  usePageMeta({
    title: 'Contact Us',
    description: `General informational enquiries, configurable shop hours, and location details for ${BUSINESS_CONFIG.brandName}.`,
  });

  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    website: '', // Honeypot anti-spam trap
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: '', text: '' });
  const [submitting, setSubmitting] = useState(false);
  const lastSubmittedAt = useRef(0);

  const validate = () => {
    const next = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your full name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please provide a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      next.subject = 'Please enter a brief subject for your general enquiry.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please enter at least 10 characters in your message.';
    }
    return next;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: '', text: '' });

    // Honeypot check (bots filling hidden field silently succeed without submitting)
    if (form.website.trim() !== '') {
      setStatus({
        type: 'success',
        text: 'Thank you. Your enquiry has been recorded.',
      });
      return;
    }

    // Client-side rate limiting
    const now = Date.now();
    if (now - lastSubmittedAt.current < RATE_LIMIT_MS) {
      const waitSec = Math.ceil((RATE_LIMIT_MS - (now - lastSubmittedAt.current)) / 1000);
      setStatus({
        type: 'error',
        text: `Please wait ${waitSec} seconds before sending another general enquiry.`,
      });
      return;
    }

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);

    try {
      if (BUSINESS_CONFIG.enquiryApiEndpoint) {
        const res = await fetch(BUSINESS_CONFIG.enquiryApiEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: form.name.trim(),
            email: form.email.trim(),
            subject: form.subject.trim(),
            message: form.message.trim(),
          }),
        });
        if (!res.ok) throw new Error('Failed to send enquiry');
      } else {
        // Standalone informational mode brief UX pause
        await new Promise((r) => setTimeout(r, 650));
      }

      lastSubmittedAt.current = Date.now();
      setForm({ name: '', email: '', subject: '', message: '', website: '' });
      setStatus({
        type: 'success',
        text: BUSINESS_CONFIG.enquiryApiEndpoint
          ? 'Thank you! Your general enquiry has been received.'
          : 'Enquiry validated! Note: Connect a live backend endpoint in business.js to transmit messages in production.',
      });
    } catch {
      setStatus({
        type: 'error',
        text: 'We could not send your enquiry right now. Please try again shortly or reach out via the contact details listed.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <PageTransition>
      {/* Hero */}
      <section className="bg-luxury-primary relative overflow-hidden pt-28 pb-14 sm:pt-34 sm:pb-18">
        <ParticleBackground density="normal" />
        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6">
          <span className="text-xs font-semibold tracking-[0.24em] text-[#FF6B00] uppercase">
            Informational Enquiry Desk
          </span>
          <h1 className="mt-3 font-[family-name:var(--font-heading)] text-[clamp(2.4rem,5.2vw,4.3rem)] font-bold text-white">
            Let’s{' '}
            <span className="font-editorial text-festive-gradient text-[1.12em] font-semibold italic">
              Connect
            </span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
            Reach out for general store information, seasonal opening hours, or responsible celebration guidance. (Configurable business placeholders shown below.)
          </p>
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Contact Information Cards */}
          <ScrollReveal stagger={0.07} className="mb-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <Card className="p-6">
              <MapPin className="mb-3 h-6 w-6 text-[#FF6B00]" />
              <h2 className="font-[family-name:var(--font-heading)] text-base font-bold text-white">
                Shop Address
              </h2>
              <p className="mt-2 text-sm text-[#A1A1AA]">
                {BUSINESS_CONFIG.contact.addressLine1}
                <br />
                {BUSINESS_CONFIG.contact.addressLine2}
              </p>
            </Card>

            <Card className="p-6">
              <Phone className="mb-3 h-6 w-6 text-[#FFD700]" />
              <h2 className="font-[family-name:var(--font-heading)] text-base font-bold text-white">
                General Contact
              </h2>
              <p className="mt-2 text-sm text-[#A1A1AA]">{BUSINESS_CONFIG.contact.phone}</p>
            </Card>

            <Card className="p-6">
              <Mail className="mb-3 h-6 w-6 text-[#FF2448]" />
              <h2 className="font-[family-name:var(--font-heading)] text-base font-bold text-white">
                Email Address
              </h2>
              <p className="mt-2 text-sm break-all text-[#A1A1AA]">
                {BUSINESS_CONFIG.contact.email}
              </p>
            </Card>

            <Card className="p-6">
              <Clock className="mb-3 h-6 w-6 text-[#FFD700]" />
              <h2 className="font-[family-name:var(--font-heading)] text-base font-bold text-white">
                Opening Hours
              </h2>
              <div className="mt-2 space-y-1 text-xs text-[#A1A1AA]">
                {BUSINESS_CONFIG.contact.openingHours.map((slot) => (
                  <p key={slot.day}>
                    <span className="text-white/90">{slot.day}:</span> {slot.hours}
                  </p>
                ))}
              </div>
            </Card>
          </ScrollReveal>

          {/* Form + Map & Social */}
          <div className="grid gap-8 lg:grid-cols-12">
            {/* General Enquiry Form */}
            <ScrollReveal className="lg:col-span-7">
              <div className="glow-border-card rounded-3xl p-7 sm:p-10">
                <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-white">
                  General Enquiry Form
                </h2>
                <p className="mt-1.5 text-sm text-[#A1A1AA]">
                  Strictly for general store & informational questions (no order requests or transactions).
                </p>

                <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                  {/* Honeypot field hidden from screen readers and sighted users */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="website-field">Website</label>
                    <input
                      id="website-field"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.website}
                      onChange={(e) => setForm({ ...form, website: e.target.value })}
                    />
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="mb-2 block text-xs font-medium text-white/90">
                        Full Name <span className="text-[#FF2448]">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your full name"
                        className="w-full rounded-xl border border-white/15 bg-[#080810] px-4 py-3 text-base text-white placeholder:text-[#A1A1AA]/60 focus:border-[#FFD700] focus:outline-none sm:text-sm"
                      />
                      {errors.name && <p className="mt-1.5 text-xs text-[#FF6B81]">{errors.name}</p>}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="mb-2 block text-xs font-medium text-white/90">
                        Email Address <span className="text-[#FF2448]">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-white/15 bg-[#080810] px-4 py-3 text-base text-white placeholder:text-[#A1A1AA]/60 focus:border-[#FFD700] focus:outline-none sm:text-sm"
                      />
                      {errors.email && <p className="mt-1.5 text-xs text-[#FF6B81]">{errors.email}</p>}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className="mb-2 block text-xs font-medium text-white/90">
                      Subject <span className="text-[#FF2448]">*</span>
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      required
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      placeholder="e.g., Seasonal store hours or safety guidelines"
                      className="w-full rounded-xl border border-white/15 bg-[#080810] px-4 py-3 text-sm text-white placeholder:text-[#A1A1AA]/60 focus:border-[#FFD700] focus:outline-none"
                    />
                    {errors.subject && <p className="mt-1.5 text-xs text-[#FF6B81]">{errors.subject}</p>}
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="mb-2 block text-xs font-medium text-white/90">
                      Message <span className="text-[#FF2448]">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Write your general informational enquiry..."
                      className="w-full rounded-xl border border-white/15 bg-[#080810] px-4 py-3 text-sm text-white placeholder:text-[#A1A1AA]/60 focus:border-[#FFD700] focus:outline-none"
                    />
                    {errors.message && <p className="mt-1.5 text-xs text-[#FF6B81]">{errors.message}</p>}
                  </div>

                  {status.text && (
                    <div
                      role="status"
                      className={`flex items-start gap-2.5 rounded-xl border p-4 text-sm ${
                        status.type === 'success'
                          ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                          : 'border-[#FF2448]/45 bg-[#FF2448]/12 text-[#FF8CA0]'
                      }`}
                    >
                      {status.type === 'success' ? (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                      ) : (
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                      )}
                      <span>{status.text}</span>
                    </div>
                  )}

                  <Button type="submit" disabled={submitting} variant="primary" size="lg">
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Submitting...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        <span>Send General Enquiry</span>
                      </>
                    )}
                  </Button>
                </form>
              </div>
            </ScrollReveal>

            {/* Configurable Map + Social Media */}
            <ScrollReveal delay={0.1} className="space-y-6 lg:col-span-5">
              <div className="glow-border-card overflow-hidden rounded-3xl p-6 sm:p-7">
                <h2 className="font-[family-name:var(--font-heading)] text-xl font-bold text-white">
                  Store Location (Configurable Map)
                </h2>
                <p className="mt-1.5 text-xs text-[#A1A1AA]">
                  {BUSINESS_CONFIG.contact.coordinatesLabel}
                </p>

                <div className="mt-4 overflow-hidden rounded-2xl border border-white/10 bg-[#080810]">
                  {BUSINESS_CONFIG.contact.mapEmbedUrl ? (
                    <iframe
                      title="Shop Location Map"
                      src={BUSINESS_CONFIG.contact.mapEmbedUrl}
                      loading="lazy"
                      className="h-64 w-full border-0"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  ) : (
                    <div className="flex h-64 flex-col items-center justify-center p-6 text-center">
                      <MapPin className="mb-3 h-8 w-8 text-[#FF6B00]" />
                      <p className="text-sm font-medium text-white">Map Embed Placeholder</p>
                      <p className="mt-1 max-w-xs text-xs text-[#A1A1AA]">
                        Add your verified Google Maps embed URL in <code className="text-[#FFD700]">src/config/business.js</code> when ready.
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div className="glow-border-card rounded-3xl p-6 sm:p-7">
                <div className="flex items-center gap-2.5">
                  <Share2 className="h-5 w-5 text-[#FFD700]" />
                  <h2 className="font-[family-name:var(--font-heading)] text-xl font-bold text-white">
                    Official Social Channels
                  </h2>
                </div>
                <p className="mt-1.5 text-xs text-[#A1A1AA]">
                  Configurable placeholder links—update with verified handles prior to launch.
                </p>
                <div className="mt-5 grid gap-3">
                  {BUSINESS_CONFIG.socials.map((soc) => (
                    <a
                      key={soc.name}
                      href={soc.url}
                      className="flex items-center justify-between rounded-xl border border-white/10 bg-[#080810] px-4 py-3 text-sm transition hover:border-[#FFD700]/60 hover:translate-x-1"
                    >
                      <span className="font-medium text-white">{soc.name}</span>
                      <span className="text-xs text-[#FFD700]">{soc.handle}</span>
                    </a>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

