import React from 'react';
import { ProductCard } from '../ui/ProductCard';
import { products } from '../../constants/data';

export const ProductGrid: React.FC = () => {
    return (
        <section id="shop" className="section-padding px-6 lg:px-8 bg-[#F8FAFC]">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-gray-900 mb-4">New Arrivals</h2>
                    <p className="text-lg sm:text-xl text-gray-600">Discover our latest expertly crafted learning materials</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {products.map((product, index) => (
                        <ProductCard key={index} {...product} />
                    ))}
                </div>
            </div>
        </section>
    );
};
