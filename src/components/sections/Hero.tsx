import React from 'react';
import { CheckCircle } from 'lucide-react';
import { Button } from '../ui/LegacyButton';

export const Hero: React.FC = () => {
    return (
        <section className="pt-32 pb-16 lg:pb-24 px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left Column */}
                    <div>
                        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl text-gray-900 mb-6 leading-tight">
                            Master English with <span className="text-[#2563EB]">Scientific Precision</span>
                        </h1>
                        <p className="text-lg sm:text-xl text-gray-600 mb-8 leading-relaxed">
                            Transform your language skills with expert-crafted guides designed by linguists and proven by thousands of successful learners worldwide.
                        </p>
                        <div className="flex items-center gap-4 mb-8">
                            <div className="flex items-center gap-2 px-4 py-2 bg-green-50 rounded-xl border border-green-200">
                                <CheckCircle size={20} className="text-green-600" />
                                <span className="font-semibold text-green-700">10k+ Learners</span>
                            </div>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Button variant="primary" className="text-lg px-8">Browse Guides</Button>
                            <Button variant="secondary" className="text-lg px-8">Learn More</Button>
                        </div>
                    </div>

                    {/* Right Column - 3D Mockup */}
                    <div className="relative">
                        <div className="relative z-10 transform lg:rotate-6 hover:rotate-0 transition-transform duration-500">
                            <div className="bg-gradient-to-br from-[#2563EB] to-[#1e40af] rounded-2xl shadow-2xl p-4 sm:p-8">
                                <img
                                    src="https://images.unsplash.com/photo-1597149305811-97fb60e49e6f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbmdsaXNoJTIwYm9vayUyMGxlYXJuaW5nJTIwZWR1Y2F0aW9ufGVufDF8fHx8MTc2OTk3MTc3MHww&ixlib=rb-4.1.0&q=80&w=1080"
                                    alt="English Learning Guide"
                                    className="w-full rounded-xl shadow-xl"
                                    loading="lazy"
                                />
                            </div>
                        </div>
                        {/* Decorative Elements */}
                        <div className="absolute -z-10 top-10 right-10 w-48 h-48 sm:w-72 sm:h-72 bg-[#F59E0B] rounded-full opacity-20 blur-3xl"></div>
                        <div className="absolute -z-10 bottom-10 left-10 w-40 h-40 sm:w-64 sm:h-64 bg-[#2563EB] rounded-full opacity-20 blur-3xl"></div>
                    </div>
                </div>
            </div>
        </section>
    );
};
