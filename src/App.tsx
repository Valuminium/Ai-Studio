import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProductCatalog } from './components/ProductCatalog';
import { ResearchSection } from './components/ResearchSection';
import { BrandMarquee, StandardsAndAbout } from './components/StandardsAndAbout';
import { ContactAndFaq } from './components/ContactAndFaq';
import { Footer } from './components/Footer';
import { ProductDetailDrawer } from './components/ProductDetailDrawer';
import { Product } from './data/catalog';

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedEnquiryKeys, setSelectedEnquiryKeys] = useState<string[]>([]);

  const handleToggleEnquiryKey = (key: string) => {
    setSelectedEnquiryKeys((prev) =>
      prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key]
    );
  };

  const handleEnquireProduct = (product: Product) => {
    setSelectedEnquiryKeys((prev) =>
      prev.includes(product.enquiryKey) ? prev : [...prev, product.enquiryKey]
    );
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-vnw-canvas text-vnw-ink flex flex-col">
        <Header />

        <main className="flex-1">
          <HeroSection onSelectProduct={setSelectedProduct} />
          <BrandMarquee />
          <ProductCatalog
            onSelectProduct={setSelectedProduct}
            onEnquireProduct={handleEnquireProduct}
            selectedEnquiryKeys={selectedEnquiryKeys}
          />
          <ResearchSection onEnquireProduct={handleEnquireProduct} />
          <StandardsAndAbout />
          <ContactAndFaq
            selectedEnquiryKeys={selectedEnquiryKeys}
            onToggleEnquiryKey={handleToggleEnquiryKey}
            onClearEnquiryKeys={() => setSelectedEnquiryKeys([])}
          />
        </main>

        <Footer />

        <ProductDetailDrawer
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onEnquireProduct={handleEnquireProduct}
          isEnquired={
            selectedProduct
              ? selectedEnquiryKeys.includes(selectedProduct.enquiryKey)
              : false
          }
        />
      </div>
    </MotionConfig>
  );
}
