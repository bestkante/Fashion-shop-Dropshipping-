
import React, { useState } from 'react';
import { Plus, Check, Info, TrendingUp, DollarSign, Sparkles, Zap, PackagePlus, Search } from 'lucide-react';
import { Product, Category, UserRole, User } from '../types';
import { MARKETPLACE_PRODUCTS } from '../constants';

interface MarketplaceProps {
  onImport: (product: Product) => void;
  importedIds: string[];
  currentUser: User | null;
}

const Marketplace: React.FC<MarketplaceProps> = ({ onImport, importedIds, currentUser }) => {
  const [filter, setFilter] = useState<'All' | 'Trending'>('All');
  
  const filteredMarketplace = MARKETPLACE_PRODUCTS.filter(p => {
    if (filter === 'Trending') return p.isNew;
    return true;
  });

  const handleBulkImportTrending = () => {
    const trending = MARKETPLACE_PRODUCTS.filter(p => p.isNew && !importedIds.includes(p.id));
    trending.forEach(p => onImport(p));
    alert(`Imported ${trending.length} trending items!`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Admin Trending Header */}
      {currentUser?.role === UserRole.ADMIN && (
        <div className="mb-12 bg-gradient-to-br from-indigo-900 via-purple-900 to-black rounded-[3rem] p-10 text-white shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-12 opacity-10 rotate-12">
            <Sparkles size={200} />
          </div>
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="max-w-xl">
              <div className="flex items-center gap-2 mb-4">
                <div className="bg-indigo-500/20 p-2 rounded-lg border border-indigo-400/30">
                  <Zap size={24} className="text-indigo-400" />
                </div>
                <span className="text-xs font-bold uppercase tracking-[0.3em] text-indigo-400">Admin Intelligence</span>
              </div>
              <h2 className="text-4xl font-display mb-4">Market Insight: High Demand Found</h2>
              <p className="text-gray-400 leading-relaxed mb-6">
                Our AI has identified 4 new high-margin trending products in the global marketplace. 
                Import them now to stay ahead of the curve.
              </p>
              <button 
                onClick={handleBulkImportTrending}
                className="flex items-center gap-2 bg-white text-black px-8 py-4 rounded-2xl font-bold uppercase tracking-widest text-[10px] hover:bg-gray-100 transition-all active:scale-95"
              >
                <PackagePlus size={18} /> Bulk Import Trending
              </button>
            </div>
            <div className="flex gap-4">
              <div className="bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-3xl">
                <p className="text-[10px] uppercase font-bold text-gray-400 mb-2">Demand Peak</p>
                <p className="text-2xl font-bold text-green-400">+240%</p>
              </div>
              <div className="bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-3xl">
                <p className="text-[10px] uppercase font-bold text-gray-400 mb-2">Avg Profit</p>
                <p className="text-2xl font-bold text-indigo-400">$85.00</p>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-display text-gray-900 mb-2">Global Sourcing</h1>
          <p className="text-gray-500 max-w-2xl text-sm uppercase tracking-widest font-bold">
            Connect with 120+ verified manufacturers
          </p>
        </div>
        <div className="flex bg-gray-100 p-1.5 rounded-2xl">
          <button 
            onClick={() => setFilter('All')}
            className={`px-6 py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${filter === 'All' ? 'bg-white text-black shadow-sm' : 'text-gray-400'}`}
          >
            All Products
          </button>
          <button 
            onClick={() => setFilter('Trending')}
            className={`px-6 py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all flex items-center gap-2 ${filter === 'Trending' ? 'bg-white text-black shadow-sm' : 'text-gray-400'}`}
          >
            <Zap size={14} className={filter === 'Trending' ? 'text-indigo-600' : ''} />
            Trending Now
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredMarketplace.map((product) => {
          const isImported = importedIds.includes(product.id);
          return (
            <div key={product.id} className="bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-xl transition-all group flex flex-col">
              <div className="relative aspect-video overflow-hidden bg-gray-50">
                <img 
                  src={product.images[0]} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 flex gap-2">
                  {product.isNew && (
                    <span className="bg-indigo-600 text-white px-3 py-1.5 rounded-full text-[8px] font-bold uppercase tracking-widest shadow-lg flex items-center gap-1">
                      <Zap size={10} fill="white" /> Trending
                    </span>
                  )}
                  <span className="bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest text-gray-700 shadow-sm border border-white/50">
                    {product.vendorName}
                  </span>
                </div>
              </div>
              
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest mb-1">{product.category}</p>
                    <h3 className="text-lg font-bold text-gray-900">{product.name}</h3>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-400 font-medium">Sale Price</p>
                    <p className="text-lg font-bold text-gray-900">${product.price}</p>
                  </div>
                </div>

                <p className="text-sm text-gray-500 line-clamp-2 mb-6 leading-relaxed">
                  {product.description}
                </p>

                <div className="mt-auto grid grid-cols-2 gap-4 border-t border-gray-50 pt-6">
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <div className="flex items-center gap-1.5 text-gray-400 mb-1">
                      <TrendingUp size={12} />
                      <span className="text-[10px] font-bold uppercase tracking-tighter">Your Cost</span>
                    </div>
                    <p className="text-sm font-bold text-gray-700">${product.vendorPrice}</p>
                  </div>
                  <div className="bg-green-50 p-3 rounded-lg">
                    <div className="flex items-center gap-1.5 text-green-400 mb-1">
                      <DollarSign size={12} />
                      <span className="text-[10px] font-bold uppercase tracking-tighter">Net Profit</span>
                    </div>
                    <p className="text-sm font-bold text-green-700">+${product.commission}</p>
                  </div>
                </div>

                <button
                  disabled={isImported}
                  onClick={() => onImport(product)}
                  className={`mt-6 w-full py-4 rounded-xl flex items-center justify-center gap-2 font-bold uppercase tracking-widest text-xs transition-all ${
                    isImported 
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                    : 'bg-black text-white hover:bg-gray-800 active:scale-[0.98] shadow-lg shadow-gray-200'
                  }`}
                >
                  {isImported ? (
                    <><Check size={16} /> Imported</>
                  ) : (
                    <><Plus size={16} /> Add to Store</>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Marketplace;
