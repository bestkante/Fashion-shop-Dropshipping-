
import React, { useState } from 'react';
import { ShoppingBag, Search, User as UserIcon, Sparkles, LayoutGrid, BarChart3, LogIn, ShieldCheck, Upload, LogOut, Settings, ChevronDown } from 'lucide-react';
import { Category, AppView, User, UserRole } from '../types';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenStylist: () => void;
  selectedCategory: string;
  onSelectCategory: (cat: Category | 'All') => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  currentView: AppView;
  onViewChange: (view: AppView) => void;
  currentUser: User | null;
  onOpenAuth: () => void;
  onLogout: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ 
  cartCount, 
  onOpenCart, 
  onOpenStylist, 
  selectedCategory, 
  onSelectCategory,
  searchQuery,
  onSearchChange,
  currentView,
  onViewChange,
  currentUser,
  onOpenAuth,
  onLogout
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-8">
            <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={() => {onViewChange('store'); onSelectCategory('All');}}>
              <h1 className="text-2xl font-display tracking-widest text-black">VOGUE AI</h1>
            </div>

            <div className="hidden md:flex space-x-6 items-center border-l border-gray-200 pl-8">
              <button 
                onClick={() => onViewChange('store')}
                className={`text-[10px] font-bold uppercase tracking-widest transition-all ${currentView === 'store' ? 'text-black' : 'text-gray-400 hover:text-black'}`}
              >
                Store
              </button>
              
              {currentUser && (
                <>
                  <button 
                    onClick={() => onViewChange('marketplace')}
                    className={`flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest transition-all ${currentView === 'marketplace' ? 'text-indigo-600' : 'text-gray-400 hover:text-black'}`}
                  >
                    <LayoutGrid size={12} />
                    Marketplace
                  </button>
                  <button 
                    onClick={() => onViewChange('dashboard')}
                    className={`flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest transition-all ${currentView === 'dashboard' ? 'text-green-600' : 'text-gray-400 hover:text-black'}`}
                  >
                    <BarChart3 size={12} />
                    Earnings
                  </button>
                  <button 
                    onClick={() => onViewChange('vendor-upload')}
                    className={`flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest transition-all ${currentView === 'vendor-upload' ? 'text-orange-600' : 'text-gray-400 hover:text-black'}`}
                  >
                    <Upload size={12} />
                    Upload
                  </button>
                </>
              )}

              {currentUser?.role === UserRole.ADMIN && (
                <button 
                  onClick={() => onViewChange('admin')}
                  className={`flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest transition-all ${currentView === 'admin' ? 'text-red-600' : 'text-gray-400 hover:text-black'}`}
                >
                  <ShieldCheck size={12} />
                  Admin
                </button>
              )}
            </div>
          </div>

          <div className="flex items-center space-x-5">
            {currentView === 'store' && (
              <div className="hidden sm:flex items-center bg-gray-50 rounded-full px-4 py-1.5 border border-gray-100 group focus-within:border-black transition-all">
                <Search size={16} className="text-gray-400 group-focus-within:text-black" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  className="bg-transparent border-none focus:ring-0 text-sm ml-2 w-32 lg:w-48 placeholder-gray-400 text-gray-800"
                />
              </div>
            )}
            
            <button 
              onClick={onOpenStylist}
              className="p-2 text-purple-600 hover:bg-purple-50 rounded-full transition-all"
            >
              <Sparkles size={20} />
            </button>

            <button 
              onClick={onOpenCart}
              className="p-2 text-gray-600 hover:text-black transition-colors relative"
            >
              <ShoppingBag size={22} />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 h-5 w-5 bg-black text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            <div className="h-8 w-px bg-gray-100 mx-2" />

            {currentUser ? (
              <div className="relative">
                <button 
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className="flex items-center gap-3 pl-2 group"
                >
                  <div className="h-10 w-10 bg-black text-white rounded-full flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                    <UserIcon size={20} />
                  </div>
                  <ChevronDown size={14} className={`text-gray-400 transition-transform ${isMenuOpen ? 'rotate-180' : ''}`} />
                </button>

                {isMenuOpen && (
                  <div className="absolute right-0 mt-3 w-56 bg-white border border-gray-100 rounded-2xl shadow-2xl py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className="px-4 py-3 border-b border-gray-50 mb-2">
                      <p className="text-xs font-bold text-gray-900 truncate">{currentUser.name}</p>
                      <p className="text-[10px] text-gray-400 uppercase tracking-widest mt-0.5">{currentUser.role}</p>
                    </div>
                    <button 
                      onClick={() => { onViewChange('account-settings'); setIsMenuOpen(false); }}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-[10px] font-bold uppercase tracking-widest text-gray-600 hover:bg-gray-50 hover:text-black transition-colors"
                    >
                      <Settings size={14} /> Account Settings
                    </button>
                    <button 
                      onClick={() => { onLogout(); setIsMenuOpen(false); }}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-[10px] font-bold uppercase tracking-widest text-red-500 hover:bg-red-50 transition-colors"
                    >
                      <LogOut size={14} /> Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button 
                onClick={onOpenAuth}
                className="flex items-center gap-2 px-5 py-2.5 bg-black text-white rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-gray-800 transition-all shadow-xl"
              >
                <LogIn size={14} /> Join Now
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
