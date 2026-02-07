import React from 'react';
import { Timer } from 'lucide-react';
import { Button } from '../ui/LegacyButton';

export const SaleBanner: React.FC = () => {
    return (
        <section className="relative overflow-hidden py-12 px-6 lg:px-8">
            <div className="absolute inset-0 bg-gradient-to-r from-[#F59E0B] to-[#EF4444]"></div>
            <div className="relative z-10 max-w-7xl mx-auto">
                <div className="text-center text-white">
                    <div className="flex items-center justify-center gap-2 mb-4">
                        <Timer size={32} />
                        <span className="text-sm sm:text-lg font-semibold uppercase tracking-wide">Limited Time Offer</span>
                    </div>
                    <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl mb-4">Winter Sale - 40% Off All Guides!</h2>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
                        <p className="text-lg sm:text-xl opacity-90">Use code:</p>
                        <span className="font-mono font-bold bg-white text-[#F59E0B] px-4 py-2 rounded-lg text-lg">WINTER40</span>
                    </div>
                    <div className="flex items-center justify-center gap-4 sm:gap-6 text-xl sm:text-2xl font-bold mb-8">
                        <div className="flex flex-col items-center">
                            <span className="text-4xl sm:text-5xl">23</span>
                            <span className="text-xs sm:text-sm opacity-75">HOURS</span>
                        </div>
                        <span className="text-3xl sm:text-4xl">:</span>
                        <div className="flex flex-col items-center">
                            <span className="text-4xl sm:text-5xl">45</span>
                            <span className="text-xs sm:text-sm opacity-75">MINUTES</span>
                        </div>
                        <span className="text-3xl sm:text-4xl">:</span>
                        <div className="flex flex-col items-center">
                            <span className="text-4xl sm:text-5xl">12</span>
                            <span className="text-xs sm:text-sm opacity-75">SECONDS</span>
                        </div>
                    </div>
                    <Button variant="secondary" className="text-lg px-8 bg-white text-[#F59E0B] hover:bg-gray-100 border-none">
                        Shop Now
                    </Button>
                </div>
            </div>
        </section>
    );
};
