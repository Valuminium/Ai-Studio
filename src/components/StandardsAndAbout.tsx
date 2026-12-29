import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import {
  ABOUT_HIGHLIGHTS,
  BRAND_ASSETS,
  MARQUEE_ITEMS,
  QUALITY_STANDARDS,
} from '../data/catalog';

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export function BrandMarquee() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <div
      aria-label="VNW Pharma quality highlights"
      className="marquee-wrapper relative border-y border-vnw-line bg-vnw-surface py-4 overflow-hidden select-none"
    >
      <div className="animate-vnw-marquee flex items-center gap-12">
        {repeated.map((phrase, idx) => (
          <span
            key={`${phrase}-${idx}`}
            className="flex items-center gap-12 text-xs font-semibold tracking-wider text-vnw-muted whitespace-nowrap shrink-0"
          >
            <span>{phrase}</span>
            <span aria-hidden="true" className="text-vnw-teal">
              ·
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function StandardsAndAbout() {
  const aboutRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: aboutRef,
    offset: ['start end', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [28, -28]);

  return (
    <>
      {/* Quality Standards */}
      <section id="standards" className="py-20 lg:py-28 bg-vnw-surface border-b border-vnw-line">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: EASE_OUT }}
            className="max-w-2xl mb-14"
          >
            <p className="text-xs font-medium tracking-wide text-vnw-teal mb-3">
              Manufacturing Standards
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.6rem] leading-[1.08] tracking-tight text-vnw-ink">
              Formulated for purity, safety, and everyday clinical trust.
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-vnw-line divide-y md:divide-y-0 md:divide-x divide-vnw-line">
            {QUALITY_STANDARDS.map((item, idx) => (
              <motion.div
                key={item.index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: EASE_OUT }}
                className="py-8 md:py-10 md:px-8 first:md:pl-0 last:md:pr-0"
              >
                <p className="font-mono tabular-nums text-xs font-semibold text-vnw-teal">
                  {item.index}.
                </p>
                <h3 className="mt-3 text-xl font-semibold tracking-tight text-vnw-ink">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-vnw-muted">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About VNW Pharma */}
      <section
        id="about"
        ref={aboutRef}
        className="py-20 lg:py-28 bg-vnw-canvas overflow-hidden"
      >
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Editorial Copy Column */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: EASE_OUT }}
              className="lg:col-span-6"
            >
              <p className="text-xs font-medium tracking-wide text-vnw-teal mb-3">About VNW</p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.08] tracking-tight text-vnw-ink">
                Built on science.
                <span className="block italic font-semibold text-vnw-muted">
                  Backed by results.
                </span>
              </h2>
              <p className="mt-6 text-base leading-relaxed text-vnw-muted max-w-[54ch]">
                VNW Pharma is a Thane-based pharmaceutical brand committed to creating accessible,
                high-quality skincare and healthcare products. We combine modern pharmaceutical
                science with accessible pricing — because great skin and hair shouldn&apos;t be a
                luxury.
              </p>

              {/* 4 Authentic Highlights */}
              <div className="mt-8 border-t border-vnw-line divide-y divide-vnw-line">
                {ABOUT_HIGHLIGHTS.map((highlight, idx) => (
                  <motion.div
                    key={highlight.title}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE_OUT }}
                    className="py-4 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-6"
                  >
                    <h3 className="text-sm font-semibold text-vnw-ink shrink-0">
                      {highlight.title}
                    </h3>
                    <p className="text-sm text-vnw-muted sm:text-right">{highlight.description}</p>
                  </motion.div>
                ))}
              </div>

              <div className="mt-8">
                <a
                  href="#contact"
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-vnw-teal hover:text-vnw-teal-dark transition-colors"
                >
                  Partner with VNW Pharma
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </a>
              </div>
            </motion.div>

            {/* Right Visual Showcase with Parallax */}
            <div className="lg:col-span-6">
              <motion.div
                style={{ y: imageY }}
                className="rounded-2xl border border-vnw-line bg-vnw-surface p-3 shadow-[0_20px_50px_rgba(11,37,48,0.08)]"
              >
                <div className="aspect-[16/10] w-full overflow-hidden rounded-xl bg-vnw-tint">
                  <img
                    src={BRAND_ASSETS.cohansShowcase}
                    alt="CoHans Whitening Soap formulated with Glutathione, Glycolic Acid, and Kojic Acid"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex items-center justify-between gap-4 px-2 pt-3 pb-1">
                  <p className="text-xs font-medium text-vnw-ink">
                    CoHans Whitening Soap · 75 g
                  </p>
                  <p className="text-xs text-vnw-muted">
                    Glutathione · Glycolic Acid · Kojic Acid
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
