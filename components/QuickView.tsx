
import React, { useState } from 'react';
import { X, Star, ShoppingBag, Check } from 'lucide-react';
import { Product } from '../types';

interface QuickViewProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (p: Product, size: string, color: string) => void;
}

const QuickView: React.FC<QuickViewProps> = ({ product, onClose, onAddToCart }) => {
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [added, setAdded] = useState(false);

  if (!product) return null;

  const handleAdd = () => {
    if (!selectedSize || !selectedColor) {
      alert("Please select size and color");
      return;
    }
    onAddToCart(product, selectedSize, selectedColor);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="fixed inset-0 bg-black/60 backdrop-blur-md" onClick={onClose} />
      <div className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[90vh]">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-white/90 rounded-full text-gray-500 hover:text-black transition-colors"
        >
          <X size={20} />
        </button>

        {/* Product Image */}
        <div className="w-full md:w-1/2 bg-gray-100 overflow-y-auto">
          <img 
            src={product.images[0]} 
            alt={product.name} 
            className="w-full h-full object-cover"
          />
        </div>

        {/* Details */}
        <div className="w-full md:w-1/2 p-8 overflow-y-auto flex flex-col">
          <div className="mb-6">
            <h2 className="text-2xl font-display text-gray-900 mb-2">{product.name}</h2>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} />
                ))}
              </div>
              <span className="text-xs text-gray-400 font-medium">({product.rating} / 5.0)</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">${product.price}</p>
          </div>

          <div className="flex-1 space-y-8">
            {/* Color selection */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-4">Color: {selectedColor}</h3>
              <div className="flex gap-3">
                {product.colors.map(color => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`h-8 px-4 rounded-full border text-xs font-medium transition-all ${
                      selectedColor === color 
                        ? 'bg-black text-white border-black' 
                        : 'bg-white text-gray-800 border-gray-200 hover:border-black'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Size selection */}
            <div>
              <div className="flex justify-between mb-4">
                <h3 className="text-xs font-bold uppercase tracking-widest text-gray-500">Size: {selectedSize}</h3>
                <button className="text-[10px] uppercase font-bold text-gray-400 border-b border-gray-200 pb-1">Size Guide</button>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {product.sizes.map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-3 border text-xs font-medium transition-all ${
                      selectedSize === size 
                        ? 'bg-black text-white border-black' 
                        : 'bg-white text-gray-800 border-gray-200 hover:border-black'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <p className="text-sm text-gray-500 leading-relaxed">
              {product.description}
            </p>
          </div>

          <div className="mt-10">
            <button 
              onClick={handleAdd}
              disabled={added}
              className={`w-full py-4 px-6 rounded-md font-bold uppercase tracking-widest text-sm flex items-center justify-center gap-3 transition-all ${
                added 
                ? 'bg-green-600 text-white' 
                : 'bg-black text-white hover:bg-gray-800 active:scale-95'
              }`}
            >
              {added ? (
                <>
                  <Check size={20} />
                  Added to Bag
                </>
              ) : (
                <>
                  <ShoppingBag size={20} />
                  Add to Bag
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickView;
