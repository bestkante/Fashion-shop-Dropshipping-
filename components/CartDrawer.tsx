
import React from 'react';
import { X, Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, size: string, color: string, delta: number) => void;
  onRemoveItem: (id: string, size: string, color: string) => void;
  onCheckout: () => void;
}

const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose, items, onUpdateQuantity, onRemoveItem, onCheckout }) => {
  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  if (!isOpen) return null;

  return (
    <>
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] transition-opacity" 
        onClick={onClose}
      />
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-[110] shadow-2xl flex flex-col transform transition-transform duration-300">
        <div className="p-8 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
          <div>
            <h2 className="text-2xl font-display tracking-wider">Your Bag</h2>
            <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">{items.length} items ready to ship</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white rounded-full transition-colors shadow-sm">
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-8 space-y-8">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-gray-300 space-y-6">
              <div className="p-6 bg-gray-50 rounded-full">
                <ShoppingBag size={48} strokeWidth={1} />
              </div>
              <div className="text-center">
                <p className="text-sm font-medium text-gray-500">Your bag is empty.</p>
                <p className="text-xs mt-1">Discover our new drops.</p>
              </div>
              <button 
                onClick={onClose}
                className="bg-black text-white px-8 py-3 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-gray-800 transition-all"
              >
                Start Browsing
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div key={`${item.id}-${item.selectedSize}-${item.selectedColor}`} className="flex gap-6 group">
                <div className="h-28 w-24 flex-shrink-0 overflow-hidden rounded-2xl bg-gray-50 border border-gray-100">
                  <img src={item.images[0]} alt={item.name} className="h-full w-full object-cover object-center group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest mb-1">{item.category}</p>
                        <h3 className="text-sm font-bold text-gray-900 leading-tight">{item.name}</h3>
                      </div>
                      <p className="text-sm font-bold text-gray-900">${item.price}</p>
                    </div>
                    <div className="mt-2 flex items-center gap-2">
                      <span className="px-2 py-0.5 bg-gray-100 rounded text-[10px] font-bold text-gray-500 uppercase">{item.selectedColor}</span>
                      <span className="px-2 py-0.5 bg-gray-100 rounded text-[10px] font-bold text-gray-500 uppercase">{item.selectedSize}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center bg-gray-50 rounded-full p-1 border border-gray-100">
                      <button 
                        onClick={() => onUpdateQuantity(item.id, item.selectedSize, item.selectedColor, -1)}
                        className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white transition-colors"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="px-4 text-xs font-bold w-12 text-center">{item.quantity}</span>
                      <button 
                        onClick={() => onUpdateQuantity(item.id, item.selectedSize, item.selectedColor, 1)}
                        className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white transition-colors"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <button 
                      onClick={() => onRemoveItem(item.id, item.selectedSize, item.selectedColor)}
                      className="text-gray-300 hover:text-red-500 transition-colors p-2"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="p-8 bg-gray-50 border-t border-gray-100 space-y-6">
            <div className="space-y-3">
              <div className="flex justify-between text-sm font-medium text-gray-500">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-lg font-bold text-gray-900">
                <span>Total Due</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
            </div>
            
            <button 
              onClick={onCheckout}
              className="w-full py-5 bg-black text-white rounded-2xl font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-2 hover:bg-gray-800 transition-all shadow-xl shadow-gray-200"
            >
              Checkout Securely <ArrowRight size={16} />
            </button>
            <p className="text-[10px] text-center text-gray-400 font-bold uppercase tracking-widest">
              Standard Global Shipping Applied at Checkout
            </p>
          </div>
        )}
      </div>
    </>
  );
};

export default CartDrawer;
