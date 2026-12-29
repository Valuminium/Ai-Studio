import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Truck,
} from 'lucide-react';
import { CONTACT_INFO, FAQS, PRODUCTS } from '../data/catalog';

interface ContactAndFaqProps {
  selectedEnquiryKeys: string[];
  onToggleEnquiryKey: (key: string) => void;
  onClearEnquiryKeys: () => void;
}

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

const PRODUCT_OPTIONS = [
  ...PRODUCTS.map((p) => ({
    key: p.enquiryKey,
    label: p.name.replace(' Whitening', '').replace('®', ''),
  })),
  { key: 'all', label: 'General / All' },
];

export function ContactAndFaq({
  selectedEnquiryKeys,
  onToggleEnquiryKey,
  onClearEnquiryKeys,
}: ContactAndFaqProps) {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [inquiryType, setInquiryType] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedSummary, setSubmittedSummary] = useState<{
    name: string;
    email: string;
    inquiryType: string;
    products: string[];
    message: string;
  } | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (!name.trim()) nextErrors.name = 'Please enter your name.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!inquiryType) nextErrors.inquiryType = 'Please select an inquiry type.';
    if (!message.trim()) nextErrors.message = 'Please enter your message.';

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const chosenLabels = PRODUCT_OPTIONS.filter((opt) =>
      selectedEnquiryKeys.includes(opt.key)
    ).map((opt) => opt.label);

    setSubmittedSummary({
      name: name.trim(),
      email: email.trim(),
      inquiryType,
      products: chosenLabels,
      message: message.trim(),
    });

    setName('');
    setCompany('');
    setEmail('');
    setPhone('');
    setInquiryType('');
    setMessage('');
    onClearEnquiryKeys();
  };

  const buildMailtoHref = () => {
    if (!submittedSummary) return CONTACT_INFO.emailHref;
    const subject = encodeURIComponent(
      `VNW Pharma Enquiry — ${submittedSummary.inquiryType}`
    );
    const body = encodeURIComponent(
      [
        `Name: ${submittedSummary.name}`,
        `Reply Email: ${submittedSummary.email}`,
        `Inquiry Type: ${submittedSummary.inquiryType}`,
        submittedSummary.products.length
          ? `Products: ${submittedSummary.products.join(', ')}`
          : '',
        '',
        submittedSummary.message,
      ]
        .filter(Boolean)
        .join('\n')
    );
    return `mailto:${CONTACT_INFO.email}?subject=${subject}&body=${body}`;
  };

  const buildWhatsAppHref = () => {
    if (!submittedSummary) return CONTACT_INFO.whatsappHref;
    const text = encodeURIComponent(
      `Hello VNW Pharma, I am ${submittedSummary.name} (${submittedSummary.inquiryType}). ${
        submittedSummary.products.length
          ? `Products: ${submittedSummary.products.join(', ')}. `
          : ''
      }${submittedSummary.message}`
    );
    return `${CONTACT_INFO.whatsappHref}?text=${text}`;
  };

  return (
    <>
      {/* Contact & Enquiry Section */}
      <section
        id="contact"
        className="py-20 lg:py-28 bg-vnw-surface border-t border-vnw-line"
      >
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Left Info Column */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: EASE_OUT }}
              className="lg:col-span-5 space-y-8"
            >
              <div>
                <p className="text-xs font-medium tracking-wide text-vnw-teal mb-3">
                  Get in Touch
                </p>
                <h2 className="font-display font-bold text-3xl sm:text-4xl leading-[1.08] tracking-tight text-vnw-ink">
                  Ready to level up{' '}
                  <em className="italic font-semibold text-vnw-muted">your routine?</em>
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-vnw-muted">
                  Talk to us about wholesale, distribution, healthcare professional samples, or
                  product enquiries across India.
                </p>
              </div>

              <div className="border-t border-vnw-line divide-y divide-vnw-line">
                <div className="py-4 flex items-start gap-3.5">
                  <Phone className="h-4 w-4 text-vnw-teal mt-1 shrink-0" />
                  <div>
                    <p className="text-xs text-vnw-muted">Call Us</p>
                    <a
                      href={CONTACT_INFO.phoneHref}
                      className="font-mono tabular-nums text-sm font-semibold text-vnw-ink hover:text-vnw-teal transition-colors"
                    >
                      {CONTACT_INFO.phoneDisplay}
                    </a>
                    <p className="text-xs text-vnw-muted mt-0.5">{CONTACT_INFO.hours}</p>
                  </div>
                </div>

                <div className="py-4 flex items-start gap-3.5">
                  <Mail className="h-4 w-4 text-vnw-teal mt-1 shrink-0" />
                  <div>
                    <p className="text-xs text-vnw-muted">Email Us</p>
                    <a
                      href={CONTACT_INFO.emailHref}
                      className="text-sm font-semibold text-vnw-ink hover:text-vnw-teal transition-colors break-all"
                    >
                      {CONTACT_INFO.email}
                    </a>
                    <p className="text-xs text-vnw-muted mt-0.5">We reply within 24 hours</p>
                  </div>
                </div>

                <div className="py-4 flex items-start gap-3.5">
                  <MapPin className="h-4 w-4 text-vnw-teal mt-1 shrink-0" />
                  <div>
                    <p className="text-xs text-vnw-muted">Location</p>
                    <p className="text-sm font-semibold text-vnw-ink">{CONTACT_INFO.address}</p>
                    <p className="mt-1 flex items-center gap-1.5 text-xs text-vnw-muted">
                      <Truck className="h-3.5 w-3.5 text-vnw-teal" />
                      {CONTACT_INFO.coverage}
                    </p>
                  </div>
                </div>

                <div className="py-4 flex items-start gap-3.5">
                  <Clock className="h-4 w-4 text-vnw-teal mt-1 shrink-0" />
                  <div>
                    <p className="text-xs text-vnw-muted">Social Channels</p>
                    <div className="mt-1.5 flex items-center gap-5 text-sm font-medium">
                      <a
                        href={CONTACT_INFO.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-vnw-ink hover:text-vnw-teal transition-colors"
                      >
                        Instagram
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                      <a
                        href={CONTACT_INFO.facebookUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-vnw-ink hover:text-vnw-teal transition-colors"
                      >
                        Facebook
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Embedded Thane Map */}
              <div className="rounded-2xl border border-vnw-line overflow-hidden bg-vnw-canvas">
                <div className="aspect-[16/9] w-full">
                  <iframe
                    title="VNW Pharma location in Thane, Maharashtra"
                    src={CONTACT_INFO.mapEmbedUrl}
                    className="h-full w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <p className="px-4 py-2.5 text-xs text-vnw-muted border-t border-vnw-line bg-vnw-canvas">
                  Thane, Maharashtra — pharmaceutical hub serving clinics and distributors across India
                </p>
              </div>
            </motion.div>

            {/* Right Enquiry Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: 0.08, ease: EASE_OUT }}
              className="lg:col-span-7 rounded-2xl border border-vnw-line bg-vnw-canvas p-6 sm:p-9"
            >
              <div className="mb-7">
                <p className="text-xs font-medium tracking-wide text-vnw-teal mb-2">
                  Send a Message
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-vnw-ink">
                  We&apos;d love to <em className="italic font-semibold text-vnw-muted">hear from you.</em>
                </h3>
              </div>

              <AnimatePresence mode="wait">
                {submittedSummary ? (
                  <motion.div
                    key="submitted"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.3, ease: EASE_OUT }}
                    className="rounded-xl border border-vnw-emerald/30 bg-vnw-surface p-6 space-y-4"
                  >
                    <div className="flex items-center gap-2.5 text-vnw-emerald">
                      <Check className="h-5 w-5" />
                      <h4 className="text-base font-semibold text-vnw-ink">
                        Enquiry prepared for {submittedSummary.name}
                      </h4>
                    </div>
                    <p className="text-sm leading-relaxed text-vnw-muted">
                      Choose how you would like to send your message directly to our Thane team:
                    </p>
                    <div className="rounded-lg bg-vnw-canvas p-4 text-xs space-y-1.5 text-vnw-muted">
                      <p>
                        <strong className="text-vnw-ink">Inquiry:</strong>{' '}
                        {submittedSummary.inquiryType}
                      </p>
                      {submittedSummary.products.length > 0 && (
                        <p>
                          <strong className="text-vnw-ink">Products:</strong>{' '}
                          {submittedSummary.products.join(', ')}
                        </p>
                      )}
                      <p>
                        <strong className="text-vnw-ink">Reply email:</strong>{' '}
                        {submittedSummary.email}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <a
                        href={buildMailtoHref()}
                        className="inline-flex items-center gap-2 rounded-lg bg-vnw-teal px-4 py-2.5 text-xs font-semibold text-white hover:bg-vnw-teal-dark transition-colors"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        Send via Email
                      </a>
                      <a
                        href={buildWhatsAppHref()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg border border-vnw-line bg-vnw-surface px-4 py-2.5 text-xs font-semibold text-vnw-ink hover:border-vnw-teal/50 transition-colors"
                      >
                        Send via WhatsApp
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                      <button
                        type="button"
                        onClick={() => setSubmittedSummary(null)}
                        className="ml-auto text-xs font-medium text-vnw-muted hover:text-vnw-ink cursor-pointer"
                      >
                        Write another
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-5"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="vnw-name"
                          className="block text-xs font-semibold text-vnw-ink mb-1.5"
                        >
                          Full Name <span className="text-vnw-teal">*</span>
                        </label>
                        <input
                          id="vnw-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your full name"
                          className={`w-full rounded-lg border bg-vnw-surface px-3.5 py-2.5 text-sm text-vnw-ink placeholder:text-vnw-muted/65 focus:outline-none focus:ring-2 focus:ring-vnw-teal/15 transition-colors ${
                            errors.name
                              ? 'border-rose-600'
                              : 'border-vnw-line focus:border-vnw-teal'
                          }`}
                        />
                        {errors.name && (
                          <p className="mt-1 text-xs text-rose-700">{errors.name}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="vnw-company"
                          className="block text-xs font-semibold text-vnw-ink mb-1.5"
                        >
                          Company / Clinic
                        </label>
                        <input
                          id="vnw-company"
                          type="text"
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder="Optional"
                          className="w-full rounded-lg border border-vnw-line bg-vnw-surface px-3.5 py-2.5 text-sm text-vnw-ink placeholder:text-vnw-muted/65 focus:border-vnw-teal focus:outline-none focus:ring-2 focus:ring-vnw-teal/15 transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="vnw-email"
                          className="block text-xs font-semibold text-vnw-ink mb-1.5"
                        >
                          Email Address <span className="text-vnw-teal">*</span>
                        </label>
                        <input
                          id="vnw-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className={`w-full rounded-lg border bg-vnw-surface px-3.5 py-2.5 text-sm text-vnw-ink placeholder:text-vnw-muted/65 focus:outline-none focus:ring-2 focus:ring-vnw-teal/15 transition-colors ${
                            errors.email
                              ? 'border-rose-600'
                              : 'border-vnw-line focus:border-vnw-teal'
                          }`}
                        />
                        {errors.email && (
                          <p className="mt-1 text-xs text-rose-700">{errors.email}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="vnw-phone"
                          className="block text-xs font-semibold text-vnw-ink mb-1.5"
                        >
                          Phone Number
                        </label>
                        <input
                          id="vnw-phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 00000 00000"
                          className="w-full rounded-lg border border-vnw-line bg-vnw-surface px-3.5 py-2.5 text-sm font-mono tabular-nums text-vnw-ink placeholder:font-sans placeholder:text-vnw-muted/65 focus:border-vnw-teal focus:outline-none focus:ring-2 focus:ring-vnw-teal/15 transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="vnw-inquiry"
                        className="block text-xs font-semibold text-vnw-ink mb-1.5"
                      >
                        Inquiry Type <span className="text-vnw-teal">*</span>
                      </label>
                      <select
                        id="vnw-inquiry"
                        value={inquiryType}
                        onChange={(e) => setInquiryType(e.target.value)}
                        className={`w-full rounded-lg border bg-vnw-surface px-3.5 py-2.5 text-sm text-vnw-ink focus:outline-none focus:ring-2 focus:ring-vnw-teal/15 transition-colors ${
                          errors.inquiryType
                            ? 'border-rose-600'
                            : 'border-vnw-line focus:border-vnw-teal'
                        }`}
                      >
                        <option value="">Select an inquiry type</option>
                        <option value="Wholesale / Distribution">Wholesale / Distribution</option>
                        <option value="Product Information">Product Information</option>
                        <option value="Healthcare Professional">Healthcare Professional</option>
                        <option value="General Query">General Query</option>
                        <option value="Press / Media">Press / Media</option>
                      </select>
                      {errors.inquiryType && (
                        <p className="mt-1 text-xs text-rose-700">{errors.inquiryType}</p>
                      )}
                    </div>

                    <div>
                      <span className="block text-xs font-semibold text-vnw-ink mb-2">
                        Product Interest{' '}
                        <span className="font-normal text-vnw-muted">(select all that apply)</span>
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {PRODUCT_OPTIONS.map((opt) => {
                          const active = selectedEnquiryKeys.includes(opt.key);
                          return (
                            <button
                              key={opt.key}
                              type="button"
                              aria-pressed={active}
                              onClick={() => onToggleEnquiryKey(opt.key)}
                              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                                active
                                  ? 'bg-vnw-ink border-vnw-ink text-white'
                                  : 'bg-vnw-surface border-vnw-line text-vnw-muted hover:border-vnw-teal/45 hover:text-vnw-ink'
                              }`}
                            >
                              {opt.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <label
                          htmlFor="vnw-message"
                          className="text-xs font-semibold text-vnw-ink"
                        >
                          Message <span className="text-vnw-teal">*</span>
                        </label>
                        <span
                          className={`font-mono tabular-nums text-[11px] ${
                            message.length > 450 ? 'text-vnw-teal' : 'text-vnw-muted'
                          }`}
                        >
                          {message.length} / 500
                        </span>
                      </div>
                      <textarea
                        id="vnw-message"
                        rows={4}
                        maxLength={500}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell us about your requirement, quantity, or any questions..."
                        className={`w-full rounded-lg border bg-vnw-surface px-3.5 py-2.5 text-sm text-vnw-ink placeholder:text-vnw-muted/65 focus:outline-none focus:ring-2 focus:ring-vnw-teal/15 transition-colors resize-y ${
                          errors.message
                            ? 'border-rose-600'
                            : 'border-vnw-line focus:border-vnw-teal'
                        }`}
                      />
                      {errors.message && (
                        <p className="mt-1 text-xs text-rose-700">{errors.message}</p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg bg-vnw-teal px-6 py-3 text-sm font-semibold text-white hover:bg-vnw-teal-dark transition-colors cursor-pointer"
                    >
                      Prepare Enquiry
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 lg:py-24 bg-vnw-canvas border-t border-vnw-line">
        <div className="mx-auto max-w-[900px] px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: EASE_OUT }}
            className="mb-10"
          >
            <p className="text-xs font-medium tracking-wide text-vnw-teal mb-3">Quick Answers</p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-vnw-ink">
              Frequently <em className="italic font-semibold text-vnw-muted">Asked.</em>
            </h2>
          </motion.div>

          <div className="border-t border-vnw-line divide-y divide-vnw-line">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full py-5 flex items-center justify-between gap-6 text-left cursor-pointer group focus-visible:outline-2 focus-visible:outline-vnw-teal"
                  >
                    <span className="text-base font-semibold text-vnw-ink group-hover:text-vnw-teal transition-colors">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 text-vnw-muted shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-vnw-teal' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.24, ease: EASE_OUT }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 pr-10 text-sm leading-relaxed text-vnw-muted">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
