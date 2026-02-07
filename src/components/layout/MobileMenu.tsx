import React from 'react';
import { Button } from '../ui/LegacyButton';

interface MobileMenuProps {
    isOpen: boolean;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen }) => {
    if (!isOpen) return null;

    return (
        <div className="md:hidden py-4 border-t border-gray-200 mt-20 bg-white/90 backdrop-blur-lg">
            <div className="flex flex-col gap-4 px-6">
                <a href="#shop" className="text-gray-700 hover:text-[#2563EB] transition-colors text-lg font-medium">Shop</a>
                <a href="#methodology" className="text-gray-700 hover:text-[#2563EB] transition-colors text-lg font-medium">Methodology</a>
                <a href="#blog" className="text-gray-700 hover:text-[#2563EB] transition-colors text-lg font-medium">Blog</a>
                <a href="#about" className="text-gray-700 hover:text-[#2563EB] transition-colors text-lg font-medium">About</a>
                <Button variant="primary" className="w-full">Get Started</Button>
            </div>
        </div>
    );
};
