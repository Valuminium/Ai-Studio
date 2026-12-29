import { useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PRODUCTS, Product } from '../data/catalog';

interface HeroSectionProps {
  onSelectProduct: (product: Product) => void;
}

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export function HeroSection({ onSelectProduct }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [imageError, setImageError] = useState<Record<string, boolean>>({});

  const skinjal = PRODUCTS.find((p) => p.id === 'skinjal')!;
  const pgHair = PRODUCTS.find((p) => p.id === 'pg-hair')!;
  const cohans = PRODUCTS.find((p) => p.id === 'cohans')!;

  // Scroll-linked parallax dispersion for the product stage
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const centerY = useTransform(scrollYProgress, [0, 1], [0, -48]);
  const leftY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const rightY = useTransform(scrollYProgress, [0, 1], [0, -24]);
  const leftX = useTransform(scrollYProgress, [0, 1], [0, -28]);
  const rightX = useTransform(scrollYProgress, [0, 1], [0, 28]);

  // Pointer-responsive subtle 3D parallax tilt
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 20 });

  const tiltMainX = useTransform(smoothX, [-1, 1], [-10, 10]);
  const tiltMainY = useTransform(smoothY, [-1, 1], [-8, 8]);
  const tiltBackX = useTransform(smoothX, [-1, 1], [12, -12]);
  const tiltBackY = useTransform(smoothY, [-1, 1], [10, -10]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const stats = [
    { value: '6+', label: 'Clinical Formulations', detail: 'Skin, hair, body & Rx tablets' },
    { value: '100%', label: 'Dermatologist Tested', detail: 'Quality-controlled batches' },
    { value: 'Thane, MH', label: 'India Operations', detail: 'Pan-India clinic distribution' },
    { value: '₹387', label: 'Skinjal Direct Retail', detail: '75 ml rich creamy facewash' },
  ];

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative overflow-hidden pt-28 pb-16 lg:pt-36 lg:pb-24 bg-vnw-canvas"
    >
      {/* Subtle architectural hairline grid background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(11,37,48,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(11,37,48,0.035)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,black,transparent)]"
      />
      {/* Gentle atmospheric aqua glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-8%] h-[540px] w-[540px] rounded-full bg-[radial-gradient(circle,rgba(0,125,148,0.12)_0%,transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-[-10%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(0,156,130,0.09)_0%,transparent_70%)]"
      />

      <div className="relative mx-auto max-w-[1200px] px-6 lg:px-8">
        {/* Main 2-column balanced split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch gap-12 lg:gap-8">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE_OUT }}
              className="text-xs font-medium tracking-wide text-vnw-teal mb-5"
            >
              Clinically formulated <span aria-hidden="true" className="mx-1.5 text-vnw-muted/60">·</span> Thane, Maharashtra
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: EASE_OUT }}
              className="font-display font-bold tracking-tight text-vnw-ink leading-[1.04]"
              style={{ fontSize: 'clamp(2.65rem, 4.8vw, 4.5rem)' }}
            >
              Science-Backed
              <span className="block text-vnw-teal">Skin &amp; Hair</span>
              <span className="block italic font-semibold text-vnw-emerald">that works.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: EASE_OUT }}
              className="mt-6 max-w-[46ch] text-base leading-relaxed text-vnw-muted"
            >
              Premium pharmaceutical-grade formulations crafted for real results — from
              dermatologist-tested facewashes to clinically formulated hair growth tablets.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24, ease: EASE_OUT }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <a
                href="#products"
                className="group inline-flex items-center gap-2.5 rounded-lg bg-vnw-teal px-6 py-3 text-sm font-semibold text-white hover:bg-vnw-teal-dark transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vnw-teal"
              >
                Explore Products
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>
              <a
                href="#research"
                className="inline-flex items-center gap-2 rounded-lg border border-vnw-line bg-vnw-surface px-6 py-3 text-sm font-semibold text-vnw-ink hover:border-vnw-teal/40 hover:bg-vnw-tint/60 transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vnw-teal"
              >
                View Formulations
              </a>
            </motion.div>
          </div>

          {/* Right Animated Product Stage */}
          <div
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="lg:col-span-6 relative min-h-[420px] sm:min-h-[480px] lg:min-h-[520px] flex items-center justify-center"
          >
            {/* Subtle orbital calibration rings */}
            <motion.div
              aria-hidden="true"
              animate={{ rotate: 360 }}
              transition={{ duration: 80, repeat: Infinity, ease: 'linear' }}
              className="pointer-events-none absolute h-[340px] w-[340px] sm:h-[420px] sm:w-[420px] rounded-full border border-dashed border-vnw-teal/15"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-[240px] w-[240px] sm:h-[290px] sm:w-[290px] rounded-full border border-vnw-line"
            />

            {/* Left Card: Skinjal Facewash */}
            <motion.button
              type="button"
              onClick={() => onSelectProduct(skinjal)}
              style={{ x: leftX, y: leftY }}
              initial={{ opacity: 0, x: -32, y: 20, rotate: -6 }}
              animate={{ opacity: 1, x: 0, y: 0, rotate: -4 }}
              transition={{ duration: 0.75, delay: 0.25, ease: EASE_OUT }}
              whileHover={{ scale: 1.04, rotate: -1, y: -8 }}
              className="absolute left-0 sm:left-4 top-6 sm:top-10 z-20 w-[160px] sm:w-[196px] rounded-2xl border border-vnw-line bg-vnw-surface p-4 text-left shadow-[0_14px_40px_rgba(11,37,48,0.08)] transition-shadow hover:shadow-[0_20px_50px_rgba(0,125,148,0.16)] cursor-pointer focus-visible:outline-2 focus-visible:outline-vnw-teal"
            >
              <motion.div style={{ x: tiltBackX, y: tiltBackY }}>
                <div className="aspect-[4/3] w-full flex items-center justify-center rounded-xl bg-vnw-canvas p-2 mb-3 overflow-hidden">
                  {!imageError[skinjal.id] ? (
                    <img
                      src={skinjal.image}
                      alt={skinjal.name}
                      referrerPolicy="no-referrer"
                      onError={() => setImageError((prev) => ({ ...prev, [skinjal.id]: true }))}
                      className="h-full w-full object-contain"
                    />
                  ) : (
                    <span className="text-xs font-medium text-vnw-muted">Skinjal</span>
                  )}
                </div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-xs text-vnw-muted">Skincare</p>
                    <p className="text-sm font-semibold text-vnw-ink leading-snug">Skinjal Facewash</p>
                    <p className="mt-0.5 text-xs font-mono tabular-nums text-vnw-teal">₹387 · 75 ml</p>
                  </div>
                  <ArrowUpRight className="h-3.5 w-3.5 text-vnw-muted shrink-0 mt-0.5" />
                </div>
              </motion.div>
            </motion.button>

            {/* Center Focal Card: VNW PG Hair Tablets */}
            <motion.button
              type="button"
              onClick={() => onSelectProduct(pgHair)}
              style={{ y: centerY }}
              initial={{ opacity: 0, scale: 0.92, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.14, ease: EASE_OUT }}
              whileHover={{ scale: 1.03, y: -10 }}
              className="relative z-30 w-[228px] sm:w-[272px] rounded-2xl border border-vnw-teal/25 bg-vnw-surface p-5 text-left shadow-[0_22px_60px_rgba(11,37,48,0.12)] transition-shadow hover:shadow-[0_28px_70px_rgba(0,125,148,0.2)] cursor-pointer focus-visible:outline-2 focus-visible:outline-vnw-teal"
            >
              <motion.div style={{ x: tiltMainX, y: tiltMainY }}>
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="aspect-[4/3] w-full flex items-center justify-center rounded-xl bg-vnw-surface p-2 mb-4 overflow-hidden"
                >
                  {!imageError[pgHair.id] ? (
                    <img
                      src={pgHair.image}
                      alt={pgHair.name}
                      referrerPolicy="no-referrer"
                      onError={() => setImageError((prev) => ({ ...prev, [pgHair.id]: true }))}
                      className="h-full w-full object-contain mix-blend-multiply"
                    />
                  ) : (
                    <span className="text-sm font-medium text-vnw-muted">PG Hair</span>
                  )}
                </motion.div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-xs text-vnw-muted">Hair Care · 6 Active Ingredients</p>
                    <p className="text-base font-semibold text-vnw-ink leading-snug mt-0.5">
                      VNW PG Hair® Tablets
                    </p>
                    <p className="mt-1 text-xs font-mono tabular-nums text-vnw-teal">10 × 10 Tablets</p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-vnw-teal shrink-0 mt-1" />
                </div>
              </motion.div>
            </motion.button>

            {/* Right Card: CoHans Whitening Soap */}
            <motion.button
              type="button"
              onClick={() => onSelectProduct(cohans)}
              style={{ x: rightX, y: rightY }}
              initial={{ opacity: 0, x: 32, y: 20, rotate: 6 }}
              animate={{ opacity: 1, x: 0, y: 0, rotate: 4 }}
              transition={{ duration: 0.75, delay: 0.32, ease: EASE_OUT }}
              whileHover={{ scale: 1.04, rotate: 1, y: -8 }}
              className="absolute right-0 sm:right-4 bottom-6 sm:bottom-10 z-20 w-[164px] sm:w-[202px] rounded-2xl border border-vnw-line bg-vnw-surface p-4 text-left shadow-[0_14px_40px_rgba(11,37,48,0.08)] transition-shadow hover:shadow-[0_20px_50px_rgba(0,125,148,0.16)] cursor-pointer focus-visible:outline-2 focus-visible:outline-vnw-teal"
            >
              <motion.div style={{ x: tiltBackX, y: tiltBackY }}>
                <div className="aspect-[4/3] w-full flex items-center justify-center rounded-xl bg-vnw-canvas p-2 mb-3 overflow-hidden">
                  {!imageError[cohans.id] ? (
                    <img
                      src={cohans.image}
                      alt={cohans.name}
                      referrerPolicy="no-referrer"
                      onError={() => setImageError((prev) => ({ ...prev, [cohans.id]: true }))}
                      className="h-full w-full object-contain mix-blend-multiply"
                    />
                  ) : (
                    <span className="text-xs font-medium text-vnw-muted">CoHans Soap</span>
                  )}
                </div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-xs text-vnw-muted">Body Care</p>
                    <p className="text-sm font-semibold text-vnw-ink leading-snug">CoHans Soap</p>
                    <p className="mt-0.5 text-xs font-mono tabular-nums text-vnw-teal">75 g · Triple Active</p>
                  </div>
                  <ArrowUpRight className="h-3.5 w-3.5 text-vnw-muted shrink-0 mt-0.5" />
                </div>
              </motion.div>
            </motion.button>
          </div>
        </div>

        {/* Full-width 4-column Key Facts Strip below the split */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.36, ease: EASE_OUT }}
          className="mt-16 lg:mt-20 grid grid-cols-2 lg:grid-cols-4 border-t border-b border-vnw-line divide-y lg:divide-y-0 lg:divide-x divide-vnw-line"
        >
          {stats.map((stat, idx) => (
            <div
              key={stat.label}
              className={`py-6 ${idx % 2 === 1 ? 'pl-6 lg:pl-8' : 'pr-6 lg:pr-8'} lg:px-8 first:lg:pl-0 last:lg:pr-0`}
            >
              <p className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold tracking-tight text-vnw-ink">
                {stat.value}
              </p>
              <p className="mt-1 text-sm font-medium text-vnw-ink">{stat.label}</p>
              <p className="mt-0.5 text-xs text-vnw-muted">{stat.detail}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
