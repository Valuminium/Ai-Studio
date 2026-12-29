import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { PRODUCTS, Product } from '../data/catalog';

interface ResearchSectionProps {
  onEnquireProduct: (product: Product) => void;
}

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export function ResearchSection({ onEnquireProduct }: ResearchSectionProps) {
  const [selectedId, setSelectedId] = useState<string>('pg-hair');
  const [activeIngredientIndex, setActiveIngredientIndex] = useState<number>(0);

  const selectedProduct = PRODUCTS.find((p) => p.id === selectedId) || PRODUCTS[1];
  const selectedActive = selectedProduct.actives[activeIngredientIndex] || selectedProduct.actives[0];

  useEffect(() => {
    setActiveIngredientIndex(0);
  }, [selectedId]);

  const maxMg =
    selectedProduct.id === 'pg-hair'
      ? 100
      : selectedProduct.id === 'storol-4' || selectedProduct.id === 'storol-8'
      ? 8
      : 0;

  return (
    <section
      id="research"
      className="relative py-20 lg:py-28 bg-vnw-deep text-white overflow-hidden"
    >
      {/* Subtle precision calibration backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:72px_72px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-[-10%] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(0,156,130,0.16)_0%,transparent_70%)]"
      />

      <div className="relative mx-auto max-w-[1200px] px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: EASE_OUT }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12"
        >
          <div>
            <p className="text-xs font-medium tracking-wide text-[#5ce1c9] mb-3">
              Formulation Data &amp; Active Research
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.08] tracking-tight text-white">
              Transparent actives.{' '}
              <em className="italic font-semibold text-white/65">Verified on every pack.</em>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-white/70">
            Explore the exact active compounds printed on VNW Pharma packaging — from measured
            milligram strengths in oral tablets to synergistic dermatological cleansing blends.
          </p>
        </motion.div>

        {/* Product Formulation Selector Tabs */}
        <div
          role="tablist"
          aria-label="Select formulation to inspect"
          className="flex items-center gap-1 overflow-x-auto pb-4 mb-10 border-b border-white/10"
        >
          {PRODUCTS.map((product) => {
            const active = product.id === selectedId;
            return (
              <button
                key={product.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setSelectedId(product.id)}
                className={`relative px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#5ce1c9] ${
                  active ? 'text-vnw-deep' : 'text-white/70 hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="research-product-tab"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-[#5ce1c9]"
                  />
                )}
                <span className="relative z-10">{product.name.replace(' Whitening', '')}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Split Stage */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedProduct.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.32, ease: EASE_OUT }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
          >
            {/* Left: Visual Specimen Plate */}
            <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-white/12 bg-vnw-deep-surface p-7">
              <div>
                <p className="text-xs font-mono tabular-nums text-[#5ce1c9]">
                  {selectedProduct.category} · {selectedProduct.packSize}
                </p>
                <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-white">
                  {selectedProduct.name}
                </h3>
                <p className="mt-1 text-sm text-white/70">{selectedProduct.subtitle}</p>
              </div>

              <div className="my-8 aspect-[4/3] w-full rounded-xl bg-white flex items-center justify-center p-6 overflow-hidden">
                <motion.img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  referrerPolicy="no-referrer"
                  initial={{ scale: 0.94, opacity: 0.85 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.4, ease: EASE_OUT }}
                  className={`h-full w-full object-contain ${
                    selectedProduct.imageBlend === 'multiply' ? 'mix-blend-multiply' : ''
                  }`}
                />
              </div>

              <div className="flex items-center justify-between gap-4 pt-4 border-t border-white/10">
                <div>
                  <p className="font-mono tabular-nums text-sm font-semibold text-white">
                    {selectedProduct.actives.length}{' '}
                    {selectedProduct.actives.length === 1 ? 'Active Compound' : 'Active Compounds'}
                  </p>
                  <p className="text-xs text-white/60">{selectedProduct.format}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onEnquireProduct(selectedProduct)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#5ce1c9] px-4 py-2 text-xs font-semibold text-vnw-deep hover:bg-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Request Spec Sheet
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Right: Interactive Composition Breakdown */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-6">
              {/* List / Dosage Visualization */}
              <div className="rounded-2xl border border-white/12 bg-vnw-deep-surface/70 p-7">
                <div className="flex items-center justify-between gap-4 mb-5">
                  <h4 className="text-sm font-semibold text-white">
                    {maxMg > 0 ? 'Measured Dosage Composition (mg / tablet)' : 'Active Formulation Matrix'}
                  </h4>
                  <span className="text-xs font-mono text-white/55">
                    Click any compound
                  </span>
                </div>

                <div className="space-y-3">
                  {selectedProduct.actives.map((active, idx) => {
                    const isFocused = idx === activeIngredientIndex;
                    const barWidth =
                      maxMg > 0 && active.numericMg
                        ? `${Math.max((active.numericMg / maxMg) * 100, 8)}%`
                        : '100%';

                    return (
                      <button
                        key={active.name}
                        type="button"
                        onClick={() => setActiveIngredientIndex(idx)}
                        className={`w-full text-left rounded-xl p-3.5 border transition-colors cursor-pointer ${
                          isFocused
                            ? 'border-[#5ce1c9]/60 bg-white/[0.06]'
                            : 'border-white/8 bg-transparent hover:border-white/20 hover:bg-white/[0.03]'
                        }`}
                      >
                        <div className="flex items-baseline justify-between gap-3">
                          <span className="text-sm font-medium text-white">{active.name}</span>
                          {active.amount ? (
                            <span className="font-mono tabular-nums text-xs font-semibold text-[#5ce1c9] shrink-0">
                              {active.amount}
                            </span>
                          ) : (
                            <span className="font-mono tabular-nums text-[11px] text-white/55 shrink-0">
                              Active 0{idx + 1}
                            </span>
                          )}
                        </div>

                        {maxMg > 0 && active.numericMg ? (
                          <div className="mt-2.5 h-2 w-full rounded-full bg-white/10 overflow-hidden">
                            <motion.div
                              initial={{ scaleX: 0 }}
                              animate={{ scaleX: 1 }}
                              transition={{ duration: 0.65, delay: idx * 0.06, ease: EASE_OUT }}
                              style={{ width: barWidth }}
                              className={`h-full origin-left rounded-full ${
                                isFocused
                                  ? 'bg-gradient-to-r from-[#009c82] to-[#5ce1c9]'
                                  : 'bg-[#007d94]'
                              }`}
                            />
                          </div>
                        ) : (
                          <p className="mt-1 text-xs text-white/60">{active.role}</p>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Side-by-side Storol 4mg vs 8mg comparison when viewing either Storol */}
                {(selectedProduct.id === 'storol-4' || selectedProduct.id === 'storol-8') && (
                  <div className="mt-6 pt-5 border-t border-white/10">
                    <p className="text-xs font-medium text-white/70 mb-3">
                      Available IP Strength Comparison — Methylprednisolone Tablets IP
                    </p>
                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between text-xs font-mono tabular-nums mb-1.5">
                          <span className={selectedProduct.id === 'storol-4' ? 'text-[#5ce1c9]' : 'text-white/65'}>
                            Storol™-4 (10 × 10)
                          </span>
                          <span className="text-white">4 mg</span>
                        </div>
                        <div className="h-2.5 w-full rounded-full bg-white/10 overflow-hidden">
                          <motion.div
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ duration: 0.6, ease: EASE_OUT }}
                            className="h-full w-1/2 origin-left rounded-full bg-[#007d94]"
                          />
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-xs font-mono tabular-nums mb-1.5">
                          <span className={selectedProduct.id === 'storol-8' ? 'text-[#5ce1c9]' : 'text-white/65'}>
                            Storol™-8 (10 × 10)
                          </span>
                          <span className="text-white">8 mg</span>
                        </div>
                        <div className="h-2.5 w-full rounded-full bg-white/10 overflow-hidden">
                          <motion.div
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ duration: 0.7, delay: 0.1, ease: EASE_OUT }}
                            className="h-full w-full origin-left rounded-full bg-[#5ce1c9]"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Selected Active Mechanism Panel */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedActive.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.24, ease: EASE_OUT }}
                  className="rounded-2xl border border-[#5ce1c9]/25 bg-vnw-deep-surface p-6"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <p className="text-xs font-medium text-[#5ce1c9]">Pharmacological Role</p>
                    {selectedActive.amount && (
                      <span className="font-mono tabular-nums text-xs text-white/75">
                        {selectedActive.amount}
                      </span>
                    )}
                  </div>
                  <h5 className="mt-1.5 text-lg font-semibold text-white">{selectedActive.name}</h5>
                  <p className="mt-1 text-xs font-medium text-white/75">{selectedActive.role}</p>
                  <p className="mt-3 text-sm leading-relaxed text-white/75">
                    {selectedActive.mechanism}
                  </p>
                  <p className="mt-4 text-[11px] text-white/50">
                    Information provided from printed product packaging for educational and healthcare
                    professional reference. Always consult a qualified practitioner for clinical guidance.
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
