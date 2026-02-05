
import React, { useState, useMemo, useEffect } from 'react';
import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import CartDrawer from './components/CartDrawer';
import AIStylist from './components/AIStylist';
import QuickView from './components/QuickView';
import Marketplace from './components/Marketplace';
import VendorDashboard from './components/VendorDashboard';
import CheckoutModal from './components/CheckoutModal';
import AuthModal from './components/AuthModal';
import AdminDashboard from './components/AdminDashboard';
import VendorUpload from './components/VendorUpload';
import AccountSettings from './components/AccountSettings';
import { INITIAL_PRODUCTS } from './constants';
import { Category, Product, CartItem, AppView, User, UserRole, UserStatus, ProductStatus, Order, OrderStatus } from './types';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [currentView, setCurrentView] = useState<AppView>('store');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isStylistOpen, setIsStylistOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Enterprise Data States
  const [allProducts, setAllProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [pendingUsers, setPendingUsers] = useState<User[]>([
    { id: 'u-1', email: 'designer@paris.fr', name: 'Jean-Luc Designers', role: UserRole.VENDOR, status: UserStatus.PENDING },
  ]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [totalEarnings, setTotalEarnings] = useState(0);

  const storeProducts = useMemo(() => {
    return allProducts.filter(p => p.status === ProductStatus.APPROVED);
  }, [allProducts]);

  const pendingProducts = useMemo(() => {
    return allProducts.filter(p => p.status === ProductStatus.PENDING);
  }, [allProducts]);

  const filteredProducts = useMemo(() => {
    return storeProducts.filter(product => {
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           product.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [storeProducts, selectedCategory, searchQuery]);

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentView('store');
    setCart([]);
  };

  const handleAddToCart = (product: Product, size: string, color: string) => {
    setCart(prev => {
      const existing = prev.find(item => 
        item.id === product.id && 
        item.selectedSize === size && 
        item.selectedColor === color
      );
      if (existing) {
        return prev.map(item => 
          item === existing ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, selectedSize: size, selectedColor: color, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id: string, size: string, color: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id && item.selectedSize === size && item.selectedColor === color) {
        return { ...item, quantity: Math.max(1, item.quantity + delta) };
      }
      return item;
    }));
  };

  const removeItem = (id: string, size: string, color: string) => {
    setCart(prev => prev.filter(item => 
      !(item.id === id && item.selectedSize === size && item.selectedColor === color)
    ));
  };

  const handleImport = (product: Product) => {
    setAllProducts(prev => {
      if (prev.some(p => p.id === product.id)) return prev;
      return [...prev, { ...product, isImported: true, status: ProductStatus.APPROVED, vendorId: currentUser?.id }];
    });
  };

  const handleVendorUpload = (productData: any) => {
    setAllProducts(prev => [...prev, { ...productData, vendorId: currentUser?.id, vendorName: currentUser?.name }]);
    setCurrentView('dashboard');
  };

  // Order Fulfillment Workflow
  const handleCheckoutSuccess = (order: Order) => {
    setOrders(prev => [order, ...prev]);
    
    // Simulate commission calculation for vendor dashboards
    const commissionEarned = order.items.reduce((acc, item) => {
      if (item.commission) return acc + (item.commission * item.quantity);
      return acc;
    }, 0);
    setTotalEarnings(prev => prev + commissionEarned);
    
    setCart([]);
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus, tracking?: string) => {
    setOrders(prev => prev.map(o => {
      if (o.id === orderId) {
        return { 
          ...o, 
          status, 
          trackingNumber: tracking || o.trackingNumber,
          supplierNotified: status === OrderStatus.SENT_TO_SUPPLIER ? true : o.supplierNotified
        };
      }
      return o;
    }));
  };

  const approveUser = (id: string) => {
    setPendingUsers(prev => prev.filter(u => u.id !== id));
    alert("Vendor verified.");
  };

  const approveProduct = (id: string) => {
    setAllProducts(prev => prev.map(p => p.id === id ? { ...p, status: ProductStatus.APPROVED } : p));
  };

  const rejectProduct = (id: string) => {
    setAllProducts(prev => prev.filter(p => p.id !== id));
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar 
        cartCount={cart.reduce((s, i) => s + i.quantity, 0)}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenStylist={() => setIsStylistOpen(true)}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        currentView={currentView}
        onViewChange={setCurrentView}
        currentUser={currentUser}
        onOpenAuth={() => setIsAuthOpen(true)}
        onLogout={handleLogout}
      />

      <main className="flex-grow bg-white">
        {currentView === 'store' && (
          <>
            <section className="relative h-[40vh] flex items-center justify-center overflow-hidden bg-black">
              <img 
                src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&q=80&w=2000" 
                className="absolute inset-0 w-full h-full object-cover opacity-40"
              />
              <div className="relative z-10 text-center text-white px-4">
                <h1 className="text-5xl md:text-7xl font-display mb-4">Artisanal Drops</h1>
                <p className="text-xs uppercase tracking-[0.5em] font-bold opacity-80">Verified Global Moderated Collection</p>
              </div>
            </section>

            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                <div>
                  <h2 className="text-4xl font-display text-gray-900 mb-2">The Collection</h2>
                  <p className="text-gray-500 text-sm uppercase tracking-widest font-bold">Live Inventory · Global Delivery</p>
                </div>
                <div className="flex gap-2">
                  {['All', ...Object.values(Category)].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat as any)}
                      className={`px-6 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all ${
                        selectedCategory === cat ? 'bg-black text-white shadow-lg' : 'bg-gray-50 text-gray-400 hover:bg-gray-100'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
                  {filteredProducts.map((product) => (
                    <ProductCard 
                      key={product.id} 
                      product={product} 
                      onAddToCart={(p) => setSelectedProduct(p)} 
                      onQuickView={(p) => setSelectedProduct(p)}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-32 bg-gray-50 rounded-3xl">
                  <p className="text-gray-400 italic mb-6">Marketplace is being updated.</p>
                </div>
              )}
            </section>
          </>
        )}

        {currentView === 'marketplace' && (
          <Marketplace onImport={handleImport} importedIds={allProducts.map(p => p.id)} currentUser={currentUser} />
        )}

        {currentView === 'dashboard' && (
          <VendorDashboard importedProducts={allProducts.filter(p => p.vendorId === currentUser?.id)} salesCount={orders.length} totalEarnings={totalEarnings} />
        )}

        {currentView === 'vendor-upload' && <VendorUpload onUpload={handleVendorUpload} />}

        {currentView === 'admin' && (
          <AdminDashboard 
            pendingUsers={pendingUsers} 
            pendingProducts={pendingProducts} 
            approvedProducts={storeProducts}
            orders={orders}
            onApproveUser={approveUser} 
            onRejectUser={() => {}} 
            onApproveProduct={approveProduct} 
            onRejectProduct={rejectProduct}
            onUpdateOrderStatus={updateOrderStatus}
          />
        )}

        {currentView === 'account-settings' && (
          <AccountSettings user={currentUser} onUpdate={() => {}} />
        )}
      </main>

      <footer className="bg-black text-white py-10 px-8 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 text-[8px] font-bold uppercase tracking-[0.5em] text-gray-500">
          <p>&copy; 2024 VOGUE AI GLOBAL SYSTEMS.</p>
          <div className="flex gap-8">
            <span className="hover:text-white cursor-pointer transition-colors">Safety</span>
            <span className="hover:text-white cursor-pointer transition-colors">Ethics</span>
            <span className="hover:text-white cursor-pointer transition-colors">Terms</span>
          </div>
        </div>
      </footer>

      <CartDrawer 
        isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} items={cart}
        onUpdateQuantity={updateQuantity} onRemoveItem={removeItem}
        onCheckout={() => {setIsCartOpen(false); setIsCheckoutOpen(true);}}
      />
      <AIStylist isOpen={isStylistOpen} onClose={() => setIsStylistOpen(false)} products={storeProducts} />
      <QuickView product={selectedProduct} onClose={() => setSelectedProduct(null)} onAddToCart={handleAddToCart} />
      <CheckoutModal isOpen={isCheckoutOpen} onClose={() => setIsCheckoutOpen(false)} items={cart} onSuccess={handleCheckoutSuccess} />
      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} onLogin={(user) => { setCurrentUser(user); setIsAuthOpen(false); }} />
    </div>
  );
};

export default App;
