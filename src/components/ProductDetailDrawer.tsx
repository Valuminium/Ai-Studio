import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, X } from 'lucide-react';
import { Product } from '../data/catalog';

interface ProductDetailDrawerProps {
  product: Product | null;
  onClose: () => void;
  onEnquireProduct: (product: Product) => void;
  isEnquired: boolean;
}

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export function ProductDetailDrawer({
  product,
  onClose,
  onEnquireProduct,
  isEnquired,
}: ProductDetailDrawerProps) {
  const [showSecondary, setShowSecondary] = useState(false);

  useEffect(() => {
    setShowSecondary(false);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [product, onClose]);

  const activeImage =
    product && showSecondary && product.secondaryImage ? product.secondaryImage : product?.image;

  return (
    <AnimatePresence>
      {product && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-drawer-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-vnw-deep/55 backdrop-blur-xs"
          />

          {/* Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.38, ease: EASE_OUT }}
            className="relative z-10 flex h-full w-full max-w-xl flex-col bg-vnw-surface shadow-2xl overflow-hidden"
          >
            {/* Sticky Top Bar */}
            <div className="flex items-center justify-between gap-4 border-b border-vnw-line px-6 py-4 bg-vnw-surface shrink-0">
              <p className="text-xs text-vnw-muted truncate">
                {product.category}
                <span aria-hidden="true" className="mx-1.5">·</span>
                <span className="font-mono tabular-nums">{product.packSize}</span>
              </p>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close product details"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-vnw-line text-vnw-ink hover:bg-vnw-tint transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-7">
              {/* Image Stage */}
              <div className="rounded-2xl border border-vnw-line bg-[#f8fcfe] p-6">
                <div className="aspect-[4/3] w-full flex items-center justify-center overflow-hidden">
                  <motion.img
                    key={activeImage}
                    src={activeImage}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.28, ease: EASE_OUT }}
                    className={`h-full w-full object-contain ${
                      product.imageBlend === 'multiply' && !showSecondary
                        ? 'mix-blend-multiply'
                        : ''
                    }`}
                  />
                </div>

                {product.secondaryImage && (
                  <div className="mt-4 flex items-center justify-center gap-2">
                    <button
                      type="button"
                      onClick={() => setShowSecondary(false)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                        !showSecondary
                          ? 'bg-vnw-ink text-white'
                          : 'bg-vnw-surface border border-vnw-line text-vnw-muted hover:text-vnw-ink'
                      }`}
                    >
                      Packshot
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowSecondary(true)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                        showSecondary
                          ? 'bg-vnw-ink text-white'
                          : 'bg-vnw-surface border border-vnw-line text-vnw-muted hover:text-vnw-ink'
                      }`}
                    >
                      {product.secondaryImageLabel || 'Alternate View'}
                    </button>
                  </div>
                )}
              </div>

              {/* Title & Overview */}
              <div>
                <h2
                  id="product-drawer-title"
                  className="font-display text-3xl font-bold tracking-tight text-vnw-ink"
                >
                  {product.name}
                </h2>
                <p className="mt-1 text-sm font-medium text-vnw-teal">{product.subtitle}</p>
                <p className="mt-4 text-sm leading-relaxed text-vnw-muted">
                  {product.longDescription}
                </p>

                <div className="mt-5 grid grid-cols-2 gap-4 py-4 border-y border-vnw-line">
                  <div>
                    <p className="text-xs text-vnw-muted">Format</p>
                    <p className="mt-0.5 text-sm font-semibold text-vnw-ink">{product.format}</p>
                  </div>
                  <div>
                    <p className="text-xs text-vnw-muted">Pricing</p>
                    <p className="mt-0.5 font-mono tabular-nums text-sm font-semibold text-vnw-ink">
                      {product.priceDisplay}
                    </p>
                  </div>
                </div>
              </div>

              {/* Composition Table */}
              <div>
                <h3 className="text-sm font-semibold text-vnw-ink mb-3">
                  Active Formulation (per packaging)
                </h3>
                <div className="divide-y divide-vnw-line border-t border-b border-vnw-line">
                  {product.actives.map((active) => (
                    <div key={active.name} className="py-3.5">
                      <div className="flex items-baseline justify-between gap-4">
                        <p className="text-sm font-semibold text-vnw-ink">{active.name}</p>
                        {active.amount && (
                          <span className="font-mono tabular-nums text-xs font-semibold text-vnw-teal shrink-0">
                            {active.amount}
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 text-xs font-medium text-vnw-muted">{active.role}</p>
                      <p className="mt-1.5 text-xs leading-relaxed text-vnw-muted/90">
                        {active.mechanism}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Usage & Storage */}
              <div className="space-y-4">
                <div>
                  <h3 className="text-xs font-semibold text-vnw-ink mb-1">Directions for Use</h3>
                  <p className="text-xs leading-relaxed text-vnw-muted">{product.usage}</p>
                </div>
                <div>
                  <h3 className="text-xs font-semibold text-vnw-ink mb-1">Storage &amp; Caution</h3>
                  <p className="text-xs leading-relaxed text-vnw-muted">{product.storageNote}</p>
                </div>
              </div>
            </div>

            {/* Sticky Footer Action */}
            <div className="border-t border-vnw-line bg-vnw-canvas px-6 py-4 flex items-center justify-between gap-4 shrink-0">
              <div>
                <p className="font-mono tabular-nums text-lg font-semibold text-vnw-ink">
                  {product.priceDisplay}
                </p>
                <p className="text-[11px] text-vnw-muted">{product.priceNote}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onEnquireProduct(product);
                  onClose();
                }}
                className={`inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isEnquired
                    ? 'bg-vnw-emerald text-white hover:bg-vnw-teal-dark'
                    : 'bg-vnw-teal text-white hover:bg-vnw-teal-dark'
                }`}
              >
                {isEnquired ? (
                  <>
                    <Check className="h-4 w-4" />
                    Selected — Go to Enquiry
                  </>
                ) : (
                  <>
                    Enquire Now
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
