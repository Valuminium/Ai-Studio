import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { BRAND_ASSETS, CONTACT_INFO } from '../data/catalog';

type LegalDoc = 'privacy' | 'terms' | null;

export function Footer() {
  const [legalDoc, setLegalDoc] = useState<LegalDoc>(null);

  return (
    <>
      <footer className="bg-vnw-deep text-white border-t border-white/10">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            <div className="md:col-span-5">
              <a href="#home" className="inline-flex items-center gap-2.5 text-lg font-bold text-white">
                <img
                  src={BRAND_ASSETS.logo}
                  alt="VNW Pharma"
                  className="h-7 w-auto object-contain"
                />
                <span>VNW Pharma</span>
              </a>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/65">
                Pharmaceutical-grade formulations for skin and hair. Crafted with care, backed by
                science, trusted by professionals.
              </p>
            </div>

            <div className="md:col-span-3">
              <h4 className="text-xs font-semibold tracking-wide text-white/90 mb-4">Navigation</h4>
              <ul className="space-y-2.5 text-sm text-white/65">
                <li>
                  <a href="#home" className="hover:text-white transition-colors">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#products" className="hover:text-white transition-colors">
                    Products
                  </a>
                </li>
                <li>
                  <a href="#research" className="hover:text-white transition-colors">
                    Research
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-white transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-white transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <h4 className="text-xs font-semibold tracking-wide text-white/90 mb-4">Contact</h4>
              <ul className="space-y-2.5 text-sm text-white/65">
                <li>{CONTACT_INFO.address}</li>
                <li>
                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="font-mono tabular-nums hover:text-white transition-colors"
                  >
                    {CONTACT_INFO.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a href={CONTACT_INFO.emailHref} className="hover:text-white transition-colors">
                    {CONTACT_INFO.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-white/55">
            <p>© 2026 VNW Pharma. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={() => setLegalDoc('privacy')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setLegalDoc('terms')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Terms of Use
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Legal Dialog */}
      <AnimatePresence>
        {legalDoc && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="legal-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLegalDoc(null)}
              className="absolute inset-0 bg-vnw-deep/65 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.2 }}
              className="relative z-10 w-full max-w-lg rounded-2xl border border-vnw-line bg-vnw-surface p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-vnw-line">
                <h3 id="legal-modal-title" className="text-lg font-semibold text-vnw-ink">
                  {legalDoc === 'privacy' ? 'Privacy Policy' : 'Terms of Use'}
                </h3>
                <button
                  type="button"
                  onClick={() => setLegalDoc(null)}
                  aria-label="Close modal"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-vnw-line text-vnw-ink hover:bg-vnw-tint cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-vnw-muted">
                {legalDoc === 'privacy' ? (
                  <>
                    <p>
                      VNW Pharma respects your privacy. Details entered into the enquiry form on
                      this site remain in your browser until you choose to send them via your own
                      email client or WhatsApp.
                    </p>
                    <p>
                      For data enquiries regarding wholesale partnerships or medical sample
                      requests, contact {CONTACT_INFO.email}.
                    </p>
                  </>
                ) : (
                  <>
                    <p>
                      Product information and packaging compositions published on this website are
                      for general informational and trade reference only and do not constitute
                      medical advice.
                    </p>
                    <p>
                      Prescription-only formulations such as Storol™-4 and Storol™-8 (Methylprednisolone
                      Tablets IP) are supplied strictly against valid medical prescriptions.
                    </p>
                  </>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
