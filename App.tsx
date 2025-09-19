import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import NewsSection from './components/NewsSection';
import Footer from './components/Footer';
import Products from './components/Products';
import Gallery from './components/Gallery';
import { CartProvider } from './contexts/CartContext';
import Cart from './components/Cart';
import Services from './components/Services';
import { AuthProvider } from './contexts/AuthContext';
import Login from './components/Login';
import ProductDetail from './components/ProductDetail';
import type { Product } from './types';
// @ts-ignore
import AOS from 'aos';
import { LanguageProvider } from './contexts/LanguageContext';
import { useTranslation } from './hooks/useTranslation';
import CMSPanel from './components/CMSPanel';
import { ThemeProvider } from './contexts/ThemeContext';

const AppContent: React.FC = () => {
  const { isLoaded } = useTranslation();

  useEffect(() => {
    if (isLoaded) {
      AOS.init({
        duration: 800,
        once: true,
        easing: 'ease-in-out',
      });
      AOS.refresh();
    }
  }, [isLoaded]);

  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCmsPanelOpen, setIsCmsPanelOpen] = useState(false);

  if (!isLoaded) {
    return (
      <div className="bg-surface dark:bg-neutral-dark text-neutral-dark dark:text-neutral-light w-screen h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-primary-light"></div>
      </div>
    );
  }

  return (
    <AuthProvider>
        <CartProvider>
          <div className="bg-surface dark:bg-neutral-dark text-neutral-dark dark:text-neutral-light font-sans antialiased transition-colors duration-300">
            <Header onLoginClick={() => setIsLoginModalOpen(true)} onCmsClick={() => setIsCmsPanelOpen(true)} />
            {isLoginModalOpen && <Login onClose={() => setIsLoginModalOpen(false)} />}
            {selectedProduct && <ProductDetail product={selectedProduct} onClose={() => setSelectedProduct(null)} />}
            {isCmsPanelOpen && <CMSPanel onClose={() => setIsCmsPanelOpen(false)} />}
            <Cart />
            <main className="container mx-auto px-4 pt-28 pb-16">
              <Hero />
              <Products onProductSelect={setSelectedProduct} />
              <Services />
              <NewsSection />
              <Gallery />
            </main>
            <Footer />
          </div>
        </CartProvider>
    </AuthProvider>
  );
};

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AppContent />
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
