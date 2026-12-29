import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, FlaskConical, Search } from 'lucide-react';
import { PRODUCTS, Product, ProductCategory } from '../data/catalog';

interface ProductCatalogProps {
  onSelectProduct: (product: Product) => void;
  onEnquireProduct: (product: Product) => void;
  selectedEnquiryKeys: string[];
}

const CATEGORIES: Array<'All' | ProductCategory> = [
  'All',
  'Skincare',
  'Hair Care',
  'Body Care',
  'Tablets',
];

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export function ProductCatalog({
  onSelectProduct,
  onEnquireProduct,
  selectedEnquiryKeys,
}: ProductCatalogProps) {
  const [activeCategory, setActiveCategory] = useState<'All' | ProductCategory>('All');
  const [query, setQuery] = useState('');
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCat = activeCategory === 'All' || product.category === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        product.name.toLowerCase().includes(q) ||
        product.subtitle.toLowerCase().includes(q) ||
        product.description.toLowerCase().includes(q) ||
        product.actives.some((a) => a.name.toLowerCase().includes(q))
      );
    });
  }, [activeCategory, query]);

  return (
    <section id="products" className="py-20 lg:py-28 bg-vnw-canvas">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: EASE_OUT }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
        >
          <div>
            <p className="text-xs font-medium tracking-wide text-vnw-teal mb-3">Our Product Range</p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.08] tracking-tight text-vnw-ink">
              Products <em className="italic font-semibold text-vnw-muted">that</em> actually deliver.
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-vnw-muted">
            Select any formulation to inspect its active ingredients printed on packaging, or add
            it directly to your wholesale or retail enquiry.
          </p>
        </motion.div>

        {/* Functional Filter Toolbar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-10 border-b border-vnw-line">
          <div
            role="tablist"
            aria-label="Filter products by category"
            className="flex items-center gap-1 overflow-x-auto pb-1 sm:pb-0"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`relative px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-vnw-teal ${
                    isActive ? 'text-white' : 'text-vnw-muted hover:text-vnw-ink'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-category-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-vnw-ink"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-64 shrink-0">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-vnw-muted"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products or actives..."
              aria-label="Search products or active ingredients"
              className="w-full rounded-lg border border-vnw-line bg-vnw-surface pl-9 pr-3 py-2 text-sm text-vnw-ink placeholder:text-vnw-muted/70 focus:border-vnw-teal focus:outline-none focus:ring-2 focus:ring-vnw-teal/15 transition-colors"
            />
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="rounded-2xl border border-vnw-line bg-vnw-surface p-12 text-center">
            <p className="text-base font-semibold text-vnw-ink">No matching formulations</p>
            <p className="mt-1 text-sm text-vnw-muted">
              Try clearing your search term or selecting a different category.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('All');
                setQuery('');
              }}
              className="mt-5 rounded-lg bg-vnw-ink px-4 py-2 text-xs font-semibold text-white hover:bg-vnw-teal transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
          >
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product, index) => {
                const isEnquired = selectedEnquiryKeys.includes(product.enquiryKey);
                const isHovered = hoveredCard === product.id;
                const displaySrc =
                  isHovered && product.secondaryImage ? product.secondaryImage : product.image;
                const hasError = brokenImages[product.id];

                return (
                  <motion.article
                    key={product.id}
                    layout
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{
                      duration: 0.42,
                      delay: index * 0.04,
                      ease: EASE_OUT,
                    }}
                    onMouseEnter={() => setHoveredCard(product.id)}
                    onMouseLeave={() => setHoveredCard(null)}
                    className="group flex flex-col rounded-2xl border border-vnw-line bg-vnw-surface overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:border-vnw-teal/35 hover:shadow-[0_18px_44px_rgba(11,37,48,0.08)]"
                  >
                    {/* Uniform Product Pedestal */}
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="relative aspect-[4/3] w-full bg-[#f8fcfe] flex items-center justify-center p-6 overflow-hidden border-b border-vnw-line/70 cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-vnw-teal"
                    >
                      {!hasError ? (
                        <motion.img
                          key={displaySrc}
                          src={displaySrc}
                          alt={product.name}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setBrokenImages((prev) => ({ ...prev, [product.id]: true }))
                          }
                          initial={{ opacity: 0.85, scale: 0.97 }}
                          animate={{ opacity: 1, scale: isHovered ? 1.05 : 1 }}
                          transition={{ duration: 0.3, ease: EASE_OUT }}
                          className={`h-full w-full object-contain ${
                            product.imageBlend === 'multiply' && !(isHovered && product.secondaryImage)
                              ? 'mix-blend-multiply'
                              : ''
                          }`}
                        />
                      ) : (
                        <div className="flex flex-col items-center justify-center gap-2 text-vnw-muted">
                          <FlaskConical className="h-8 w-8 text-vnw-teal/60" />
                          <span className="text-xs font-medium">{product.name}</span>
                        </div>
                      )}

                      {product.secondaryImage && (
                        <span className="pointer-events-none absolute bottom-3 right-3 text-[11px] font-medium text-vnw-muted/80 bg-vnw-surface/85 px-2 py-0.5 rounded">
                          {isHovered ? product.secondaryImageLabel : 'Hover to preview'}
                        </span>
                      )}
                    </button>

                    {/* Clean Card Body */}
                    <div className="flex flex-1 flex-col p-6">
                      {/* Unboxed static metadata separated by middot */}
                      <p className="text-xs text-vnw-muted">
                        <span>{product.category}</span>
                        <span aria-hidden="true" className="mx-1.5">·</span>
                        <span className="font-mono tabular-nums">{product.packSize}</span>
                        {product.featured && (
                          <>
                            <span aria-hidden="true" className="mx-1.5">·</span>
                            <span className="text-vnw-teal font-medium">Featured</span>
                          </>
                        )}
                        {product.prescriptionOnly && (
                          <>
                            <span aria-hidden="true" className="mx-1.5">·</span>
                            <span className="text-vnw-ink font-medium">Rx</span>
                          </>
                        )}
                      </p>

                      <h3 className="mt-2 text-lg font-semibold tracking-tight text-vnw-ink">
                        <button
                          type="button"
                          onClick={() => onSelectProduct(product)}
                          className="text-left hover:text-vnw-teal transition-colors cursor-pointer"
                        >
                          {product.name}
                        </button>
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-vnw-muted line-clamp-3">
                        {product.description}
                      </p>

                      {/* Key active summary line */}
                      <p className="mt-4 text-xs text-vnw-muted/90 truncate">
                        Actives: {product.actives.map((a) => a.name).join(', ')}
                      </p>

                      {/* Bottom Baseline Aligned Price + Actions */}
                      <div className="mt-auto pt-5 flex items-center justify-between gap-3 border-t border-vnw-line/70">
                        <div>
                          <p className="font-mono tabular-nums text-base font-semibold text-vnw-ink">
                            {product.priceDisplay}
                          </p>
                          <p className="text-[11px] text-vnw-muted">{product.priceNote}</p>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => onSelectProduct(product)}
                            className="inline-flex items-center justify-center rounded-lg border border-vnw-line px-3 py-2 text-xs font-semibold text-vnw-ink hover:border-vnw-teal/50 hover:text-vnw-teal transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            Details
                          </button>
                          <button
                            type="button"
                            onClick={() => onEnquireProduct(product)}
                            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                              isEnquired
                                ? 'bg-vnw-emerald text-white hover:bg-vnw-teal-dark'
                                : 'bg-vnw-teal text-white hover:bg-vnw-teal-dark'
                            }`}
                          >
                            {isEnquired ? (
                              <>
                                <Check className="h-3.5 w-3.5" />
                                Added
                              </>
                            ) : (
                              <>
                                Enquire
                                <ArrowRight className="h-3.5 w-3.5" />
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
}
