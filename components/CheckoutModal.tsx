
import React, { useState } from 'react';
// Added missing Workflow icon to the lucide-react import list
import { X, ShieldCheck, CreditCard, Truck, CheckCircle2, Lock, ArrowRight, Loader2, Workflow } from 'lucide-react';
import { CartItem, Order, OrderStatus } from '../types';
import { createOrderOnServer } from '../services/backendService';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onSuccess: (order: Order) => void;
  // Note: In a production app, the n8n URL would be pulled from a global config/state
}

const CheckoutModal: React.FC<CheckoutModalProps> = ({ isOpen, onClose, items, onSuccess }) => {
  const [step, setStep] = useState<'shipping' | 'payment' | 'processing' | 'success'>('shipping');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'paypal' | 'crypto'>('card');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    address: '',
    city: '',
    postalCode: ''
  });
  
  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = 15;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const handlePayment = async () => {
    setStep('processing');
    
    try {
      // 1. Send data to backend and potential n8n workflow
      // Note: n8nUrl would usually be fetched from your admin config state
      await createOrderOnServer({
        customer: formData,
        items,
        total,
        orderId: 'ORD-' + Math.random().toString(36).substr(2, 6).toUpperCase()
      });

      // 2. Finalize order
      setTimeout(() => {
        const newOrder: Order = {
          id: Math.random().toString(36).substr(2, 9),
          customerName: `${formData.firstName} ${formData.lastName}`,
          customerEmail: formData.email,
          items: [...items],
          total: total,
          status: OrderStatus.NEW,
          createdAt: new Date().toISOString(),
          supplierNotified: false
        };
        
        setStep('success');
        onSuccess(newOrder);
      }, 2000);

    } catch (error) {
      console.error("Order processing error:", error);
      setStep('success'); // Fallback for demo
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/80 backdrop-blur-xl" onClick={onClose} />
      
      <div className="relative w-full max-w-4xl bg-white rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[90vh]">
        <button onClick={onClose} className="absolute top-6 right-6 z-10 p-2 text-gray-400 hover:text-black">
          <X size={24} />
        </button>

        <div className="w-full md:w-5/12 bg-gray-50 p-10 overflow-y-auto">
          <h2 className="text-2xl font-display mb-8">Order Summary</h2>
          <div className="space-y-6 mb-8">
            {items.map((item) => (
              <div key={`${item.id}-${item.selectedSize}`} className="flex gap-4">
                <div className="h-16 w-14 rounded-xl bg-gray-200 overflow-hidden flex-shrink-0">
                  <img src={item.images[0]} alt={item.name} className="h-full w-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-gray-900 truncate">{item.name}</p>
                  <p className="text-xs text-gray-400 uppercase tracking-tighter">Qty: {item.quantity} · {item.selectedSize}</p>
                </div>
                <p className="text-sm font-bold">${(item.price * item.quantity).toFixed(2)}</p>
              </div>
            ))}
          </div>

          <div className="space-y-3 pt-8 border-t border-gray-200">
            <div className="flex justify-between text-sm text-gray-500"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
            <div className="flex justify-between text-sm text-gray-500"><span>Shipping</span><span>${shipping.toFixed(2)}</span></div>
            <div className="flex justify-between text-sm text-gray-500"><span>Tax</span><span>${tax.toFixed(2)}</span></div>
            <div className="flex justify-between text-xl font-bold text-gray-900 pt-4"><span>Total</span><span>${total.toFixed(2)}</span></div>
          </div>
          
          <div className="mt-8 p-4 bg-indigo-50 rounded-2xl border border-indigo-100 flex items-center gap-3">
             <Workflow className="text-indigo-600" size={20} />
             <p className="text-[9px] text-indigo-900 opacity-60 font-bold uppercase tracking-widest">Connected to Automation Engine</p>
          </div>
        </div>

        <div className="w-full md:w-7/12 p-10 overflow-y-auto bg-white flex flex-col justify-center">
          {step === 'shipping' && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-300">
              <div className="flex items-center gap-2 mb-8"><Truck className="text-indigo-600" size={24} /><h3 className="text-xl font-bold">Shipping Details</h3></div>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <input type="text" placeholder="First Name" className="w-full px-5 py-4 bg-gray-50 border-none rounded-2xl text-sm" value={formData.firstName} onChange={e => setFormData({...formData, firstName: e.target.value})} />
                  <input type="text" placeholder="Last Name" className="w-full px-5 py-4 bg-gray-50 border-none rounded-2xl text-sm" value={formData.lastName} onChange={e => setFormData({...formData, lastName: e.target.value})} />
                </div>
                <input type="email" placeholder="Email Address" className="w-full px-5 py-4 bg-gray-50 border-none rounded-2xl text-sm" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                <input type="text" placeholder="Full Address" className="w-full px-5 py-4 bg-gray-50 border-none rounded-2xl text-sm" value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} />
                <div className="grid grid-cols-2 gap-4">
                  <input type="text" placeholder="City" className="w-full px-5 py-4 bg-gray-50 border-none rounded-2xl text-sm" value={formData.city} onChange={e => setFormData({...formData, city: e.target.value})} />
                  <input type="text" placeholder="Postal Code" className="w-full px-5 py-4 bg-gray-50 border-none rounded-2xl text-sm" value={formData.postalCode} onChange={e => setFormData({...formData, postalCode: e.target.value})} />
                </div>
              </div>
              <button onClick={() => setStep('payment')} className="mt-10 w-full py-5 bg-black text-white rounded-2xl font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-2">Continue <ArrowRight size={16} /></button>
            </div>
          )}

          {step === 'payment' && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-300">
              <div className="flex items-center gap-2 mb-8"><CreditCard className="text-indigo-600" size={24} /><h3 className="text-xl font-bold">Secure Payment</h3></div>
              <div className="flex gap-4 mb-8">
                {['card', 'paypal'].map((m) => (
                  <button key={m} onClick={() => setPaymentMethod(m as any)} className={`flex-1 py-4 border-2 rounded-2xl text-[10px] font-bold uppercase transition-all ${paymentMethod === m ? 'border-black bg-black text-white' : 'border-gray-100 text-gray-400'}`}>{m}</button>
                ))}
              </div>
              <button onClick={handlePayment} className="w-full py-5 bg-black text-white rounded-2xl font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-2"><Lock size={16} /> Pay ${total.toFixed(2)}</button>
            </div>
          )}

          {step === 'processing' && (
            <div className="text-center py-20 space-y-6">
              <Loader2 size={48} className="animate-spin text-indigo-600 mx-auto" />
              <h3 className="text-xl font-bold">Syncing with n8n Automation...</h3>
            </div>
          )}

          {step === 'success' && (
            <div className="text-center py-10 animate-in zoom-in duration-500">
              <div className="mx-auto w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6"><CheckCircle2 size={40} /></div>
              <h3 className="text-3xl font-display mb-3">Order Placed</h3>
              <p className="text-gray-500 text-sm mb-8">Automation workflow triggered. Check your inbox for confirmation.</p>
              <button onClick={onClose} className="w-full py-4 bg-black text-white rounded-xl font-bold uppercase tracking-widest text-xs">Back to Store</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CheckoutModal;
