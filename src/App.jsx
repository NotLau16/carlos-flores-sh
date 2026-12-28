import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import BrandCarousel from './components/BrandCarousel';
import CompanySection from './components/CompanySection';
import CatalogDivisions from './components/CatalogDivisions';
import CommunitySection from './components/CommunitySection';
import ContactFooter from './components/ContactFooter';
import IntroOverlay from './components/IntroOverlay';

export default function App() {
  const [quoteItems, setQuoteItems] = useState([]);
  const [introVisible, setIntroVisible] = useState(true);

  const handleFinishIntro = useCallback(() => {
    setIntroVisible(false);
  }, []);

  const handleToggleQuote = (itemName) => {
    setQuoteItems((prev) =>
      prev.includes(itemName)
        ? prev.filter((i) => i !== itemName)
        : [...prev, itemName]
    );
  };

  const handleRemoveQuote = (itemName) => {
    setQuoteItems((prev) => prev.filter((i) => i !== itemName));
  };

  const handleClearQuote = () => setQuoteItems([]);

  const scrollToContact = () => {
    const el = document.getElementById('contacto');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white text-[#0F293B]">
      <IntroOverlay isVisible={introVisible} onFinish={handleFinishIntro} />

      <Header quoteCount={quoteItems.length} onOpenQuote={scrollToContact} />
      <main>
        <HeroSection />
        <BrandCarousel />
        <CompanySection />
        <CatalogDivisions quoteItems={quoteItems} onToggleQuote={handleToggleQuote} />
        <CommunitySection />
        <ContactFooter
          quoteItems={quoteItems}
          onRemoveQuote={handleRemoveQuote}
          onClearQuote={handleClearQuote}
        />
      </main>
    </div>
  );
}
