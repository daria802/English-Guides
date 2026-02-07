import React from 'react';
import { BookOpen, Menu, X } from 'lucide-react';
import { Button } from '../ui/LegacyButton';

interface NavbarProps {
    mobileMenuOpen: boolean;
    setMobileMenuOpen: (open: boolean) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ mobileMenuOpen, setMobileMenuOpen }) => {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 glassmorphism">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <div className="flex items-center gap-2">
                        <BookOpen size={32} className="text-[#2563EB]" />
                        <span className="text-2xl font-bold text-gray-900">Linguist Pro</span>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center gap-8">
                        <a href="#shop" className="text-gray-700 hover:text-[#2563EB] transition-colors">Shop</a>
                        <a href="#methodology" className="text-gray-700 hover:text-[#2563EB] transition-colors">Methodology</a>
                        <a href="#blog" className="text-gray-700 hover:text-[#2563EB] transition-colors">Blog</a>
                        <a href="#about" className="text-gray-700 hover:text-[#2563EB] transition-colors">About</a>
                        <Button variant="primary">Get Started</Button>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden p-2"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>
        </nav>
    );
};
