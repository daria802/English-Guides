import React from 'react';
import { BookOpen, Linkedin, Instagram, Youtube, CreditCard, Shield } from 'lucide-react';
import { Button } from '../ui/LegacyButton';

export const Footer: React.FC = () => {
    return (
        <footer className="bg-gray-900 text-gray-300 py-16 px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Column 1 - Brand */}
                    <div>
                        <div className="flex items-center gap-2 mb-4">
                            <BookOpen size={28} className="text-[#2563EB]" />
                            <span className="text-xl font-bold text-white">Linguist Pro</span>
                        </div>
                        <p className="text-gray-400 leading-relaxed">
                            Expert-crafted English learning guides designed by linguists for serious learners.
                        </p>
                    </div>

                    {/* Column 2 - Shop */}
                    <div>
                        <h3 className="text-white font-semibold text-lg mb-4">Shop</h3>
                        <ul className="space-y-3">
                            <li><a href="#" className="hover:text-[#2563EB] transition-colors">All Guides</a></li>
                            <li><a href="#" className="hover:text-[#2563EB] transition-colors">Grammar</a></li>
                            <li><a href="#" className="hover:text-[#2563EB] transition-colors">Vocabulary</a></li>
                            <li><a href="#" className="hover:text-[#2563EB] transition-colors">Business English</a></li>
                            <li><a href="#" className="hover:text-[#2563EB] transition-colors">Pronunciation</a></li>
                        </ul>
                    </div>

                    {/* Column 3 - Company */}
                    <div>
                        <h3 className="text-white font-semibold text-lg mb-4">Company</h3>
                        <ul className="space-y-3">
                            <li><a href="#" className="hover:text-[#2563EB] transition-colors">About Us</a></li>
                            <li><a href="#" className="hover:text-[#2563EB] transition-colors">Our Methodology</a></li>
                            <li><a href="#" className="hover:text-[#2563EB] transition-colors">Blog</a></li>
                            <li><a href="#" className="hover:text-[#2563EB] transition-colors">Contact</a></li>
                            <li><a href="#" className="hover:text-[#2563EB] transition-colors">Careers</a></li>
                        </ul>
                    </div>

                    {/* Column 4 - Newsletter */}
                    <div>
                        <h3 className="text-white font-semibold text-lg mb-4">Stay Updated</h3>
                        <p className="text-gray-400 mb-4">Get weekly tips and exclusive offers.</p>
                        <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
                            <input
                                type="email"
                                placeholder="Your email"
                                className="w-full px-4 py-3 rounded-xl bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-[#2563EB] transition-colors"
                            />
                            <Button variant="primary" className="w-full">Subscribe</Button>
                        </form>
                    </div>
                </div>

                {/* Bottom Section */}
                <div className="border-t border-gray-800 pt-8">
                    <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
                        {/* Social Media */}
                        <div className="flex items-center gap-4">
                            <a href="#" className="p-2 bg-gray-800 rounded-lg hover:bg-[#2563EB] transition-colors" aria-label="LinkedIn">
                                <Linkedin size={20} />
                            </a>
                            <a href="#" className="p-2 bg-gray-800 rounded-lg hover:bg-[#2563EB] transition-colors" aria-label="Instagram">
                                <Instagram size={20} />
                            </a>
                            <a href="#" className="p-2 bg-gray-800 rounded-lg hover:bg-[#2563EB] transition-colors" aria-label="Youtube">
                                <Youtube size={20} />
                            </a>
                        </div>

                        {/* Trust Icons */}
                        <div className="flex items-center gap-6 text-gray-500">
                            <div className="flex items-center gap-2">
                                <CreditCard size={24} />
                                <span className="text-sm">Visa</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <CreditCard size={24} />
                                <span className="text-sm">Mastercard</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Shield size={24} />
                                <span className="text-sm">Secure Checkout</span>
                            </div>
                        </div>

                        {/* Copyright */}
                        <div className="text-gray-500 text-sm">
                            © 2026 Linguist Pro. All rights reserved.
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};
