import React from 'react';
import { Star, ShoppingCart } from 'lucide-react';

interface ProductCardProps {
  image: string;
  category: string;
  title: string;
  rating: number;
  price: string;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  image,
  category,
  title,
  rating,
  price
}) => {
  return (
    <div className="bg-white rounded-xl shadow-soft hover:shadow-lg transition-all duration-300 overflow-hidden group">
      <div className="aspect-square overflow-hidden bg-gray-100">
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-6">
        <span className="inline-block px-3 py-1 bg-[#F8FAFC] text-[#2563EB] text-xs font-medium rounded-full mb-3">
          {category}
        </span>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
        <div className="flex items-center gap-1 mb-4">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              size={16}
              className={i < rating ? 'fill-[#F59E0B] text-[#F59E0B]' : 'text-gray-300'}
            />
          ))}
          <span className="text-sm text-gray-600 ml-1">({rating}.0)</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-gray-900">${price}</span>
          <button className="p-3 bg-[#2563EB] text-white rounded-xl hover:bg-[#1d4ed8] transition-colors">
            <ShoppingCart size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};
