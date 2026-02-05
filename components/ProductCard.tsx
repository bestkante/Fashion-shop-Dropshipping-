
import React from 'react';
import { Heart, Plus } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (p: Product) => void;
  onQuickView: (p: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart, onQuickView }) => {
  return (
    <div className="group relative">
      <div className="aspect-[4/5] w-full overflow-hidden rounded-lg bg-gray-100 transition-transform duration-500 ease-out group-hover:shadow-xl">
        <img
          src={product.images[0]}
          alt={product.name}
          className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
        />
        
        {product.isNew && (
          <span className="absolute top-4 left-4 bg-white text-black text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-sm">
            New Arrival
          </span>
        )}
        
        {product.isSale && (
          <span className="absolute top-4 left-4 bg-red-600 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-sm">
            Sale
          </span>
        )}

        <button className="absolute top-4 right-4 p-2 bg-white/90 rounded-full text-gray-400 hover:text-red-500 transition-colors shadow-sm opacity-0 group-hover:opacity-100">
          <Heart size={18} />
        </button>

        <div className="absolute inset-0 flex items-end justify-center p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button 
            onClick={() => onQuickView(product)}
            className="w-full bg-white py-3 px-6 rounded-md text-black font-medium text-sm transition-transform hover:scale-105 active:scale-95 shadow-lg"
          >
            Quick View
          </button>
        </div>
      </div>

      <div className="mt-4 flex justify-between">
        <div>
          <h3 className="text-sm font-medium text-gray-900 group-hover:text-black transition-colors">
            {product.name}
          </h3>
          <p className="mt-1 text-xs text-gray-500 uppercase tracking-widest">{product.category}</p>
        </div>
        <p className="text-sm font-bold text-gray-900">${product.price}</p>
      </div>
    </div>
  );
};

export default ProductCard;
