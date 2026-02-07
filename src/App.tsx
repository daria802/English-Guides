import React, { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { Navbar } from './components/layout/Navbar';
import { MobileMenu } from './components/layout/MobileMenu';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { ProductGrid } from './components/sections/ProductGrid';
import { SaleBanner } from './components/sections/SaleBanner';
import { AboutUs } from './components/sections/AboutUs';
import { Discovery } from './components/sections/Discovery';

const App: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <Navbar
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />

      {/* Mobile Menu */}
      <MobileMenu isOpen={mobileMenuOpen} />

      <main>
        {/* Hero Section */}
        <Hero />

        {/* Product Grid */}
        <ProductGrid />

        {/* Sales Banner */}
        <SaleBanner />

        {/* Brand Story */}
        <AboutUs />

        {/* Interactive Discovery */}
        <Discovery />
      </main>

      {/* Footer */}
      <Footer />

      {/* Sticky Chatbot Icon */}
      <button
        className="fixed bottom-8 right-8 w-16 h-16 bg-[#2563EB] text-white rounded-full shadow-2xl hover:bg-[#1d4ed8] transition-all hover:scale-110 flex items-center justify-center z-50 overflow-hidden"
        aria-label="Open chat"
      >
        <MessageCircle size={28} />
      </button>
    </div>
  );
};

export default App;
