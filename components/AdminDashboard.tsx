
import React, { useState } from 'react';
import { User, Product, UserStatus, ProductStatus, Order, OrderStatus, ApiConfig } from '../types';
import { Check, X, ShieldAlert, Package, Users, Info, Globe, TrendingUp, ShoppingBag, Truck, Send, Mail, Search, FileDown, BellRing, Settings, Key, CreditCard, Activity, Cpu, Database, Server, Workflow, Zap, Radio } from 'lucide-react';
import { triggerN8nWorkflow } from '../services/backendService';

interface AdminDashboardProps {
  pendingUsers: User[];
  pendingProducts: Product[];
  approvedProducts: Product[];
  orders: Order[];
  onApproveUser: (id: string) => void;
  onRejectUser: (id: string) => void;
  onApproveProduct: (id: string) => void;
  onRejectProduct: (id: string) => void;
  onUpdateOrderStatus: (orderId: string, status: OrderStatus, tracking?: string) => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ 
  pendingUsers, 
  pendingProducts, 
  approvedProducts,
  orders,
  onApproveUser, 
  onRejectUser, 
  onApproveProduct, 
  onRejectProduct,
  onUpdateOrderStatus
}) => {
  const [activeTab, setActiveTab] = useState<'orders' | 'moderation' | 'connectivity' | 'integrations'>('orders');
  const [trackingInput, setTrackingInput] = useState<{ [key: string]: string }>({});
  const [isTestingN8n, setIsTestingN8n] = useState(false);
  const [apiConfig, setApiConfig] = useState<ApiConfig>({
    stripeKey: '',
    paypalId: '',
    cjDropshippingKey: '',
    n8nWebhookUrl: '',
    isLive: false,
    isAutomationEnabled: true
  });

  const handleTestN8n = async () => {
    if (!apiConfig.n8nWebhookUrl) return alert("Please enter an n8n Webhook URL first.");
    setIsTestingN8n(true);
    const result = await triggerN8nWorkflow(apiConfig.n8nWebhookUrl, { test: true, message: "Handshake from Vogue AI Admin" });
    setIsTestingN8n(false);
    if (result.success) alert("n8n Handshake Successful! Workflow triggered.");
    else alert("Connection Failed. Check your n8n URL and ensure the Webhook Node is active.");
  };

  const handleSendToSupplier = (order: Order) => {
    alert(`Order #${order.id.slice(-6).toUpperCase()} forwarded to Supplier via ${apiConfig.isLive ? 'Live API' : 'Sandbox Emulator'}`);
    onUpdateOrderStatus(order.id, OrderStatus.SENT_TO_SUPPLIER);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-display text-gray-900">Enterprise Control</h1>
          <p className="text-gray-500 mt-2 uppercase tracking-widest text-[10px] font-bold">VOGUE AI Operational Center</p>
        </div>
        <div className="flex bg-gray-100 p-1 rounded-2xl overflow-x-auto max-w-full">
          {[
            { id: 'orders', label: 'Orders', icon: ShoppingBag },
            { id: 'moderation', label: 'Moderation', icon: ShieldAlert },
            { id: 'connectivity', label: 'Architecture', icon: Cpu },
            { id: 'integrations', label: 'APIs & Automation', icon: Key },
          ].map(tab => (
            <button 
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all whitespace-nowrap ${activeTab === tab.id ? 'bg-white text-black shadow-sm' : 'text-gray-400'}`}
            >
              <tab.icon size={12} />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'orders' && (
        <div className="bg-white border border-gray-100 rounded-[2rem] shadow-sm overflow-hidden animate-in fade-in duration-300">
          <div className="p-8 border-b border-gray-50 flex justify-between items-center">
            <h2 className="text-xl font-bold">Order Management</h2>
            <div className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 ${apiConfig.isLive ? 'bg-green-100 text-green-600' : 'bg-yellow-100 text-yellow-600'}`}>
              <Radio size={12} className={apiConfig.isLive ? 'animate-pulse' : ''} /> {apiConfig.isLive ? 'Production' : 'Sandbox'}
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50/50 text-[10px] font-bold uppercase tracking-widest text-gray-400">
                  <th className="px-8 py-4">Ref ID</th>
                  <th className="px-8 py-4">Customer</th>
                  <th className="px-8 py-4">Status</th>
                  <th className="px-8 py-4">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {orders.length === 0 ? (
                  <tr><td colSpan={4} className="px-8 py-20 text-center text-gray-400 italic">No orders yet.</td></tr>
                ) : (
                  orders.map(order => (
                    <tr key={order.id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-8 py-6">
                        <p className="text-sm font-bold">#ORD-{order.id.slice(-6).toUpperCase()}</p>
                        <p className="text-[10px] text-gray-400">Created: {new Date(order.createdAt).toLocaleDateString()}</p>
                      </td>
                      <td className="px-8 py-6">
                        <p className="text-sm font-medium">{order.customerName}</p>
                        <p className="text-[10px] text-gray-400">{order.customerEmail}</p>
                      </td>
                      <td className="px-8 py-6">
                        <span className={`px-3 py-1 rounded-full text-[8px] font-bold uppercase tracking-widest ${
                          order.status === OrderStatus.NEW ? 'bg-blue-50 text-blue-600' :
                          order.status === OrderStatus.SENT_TO_SUPPLIER ? 'bg-orange-50 text-orange-600' :
                          'bg-green-50 text-green-600'
                        }`}>
                          {order.status.replace(/_/g, ' ')}
                        </span>
                      </td>
                      <td className="px-8 py-6 flex gap-2">
                        {order.status === OrderStatus.NEW && (
                          <button onClick={() => handleSendToSupplier(order)} className="bg-black text-white px-4 py-2 rounded-lg text-[10px] font-bold uppercase">Dispatch</button>
                        )}
                        <button className="p-2 bg-gray-100 text-gray-400 rounded-lg"><FileDown size={14} /></button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'connectivity' && (
        <div className="bg-white border border-gray-100 rounded-[3rem] p-12 shadow-xl animate-in slide-in-from-bottom-4 duration-500">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-display mb-8 text-center">Intelligent Architecture</h2>
            <div className="flex flex-col md:flex-row items-center justify-between gap-12 relative">
              <div className="flex flex-col items-center gap-4 text-center w-full md:w-1/4">
                <div className="h-20 w-20 bg-black text-white rounded-3xl flex items-center justify-center shadow-2xl">
                  <Activity size={32} />
                </div>
                <h4 className="font-bold text-xs uppercase tracking-widest">Frontend</h4>
              </div>
              <div className="hidden md:block h-px bg-gray-200 flex-1" />
              <div className="flex flex-col items-center gap-4 text-center w-full md:w-1/4">
                <div className="h-20 w-20 bg-indigo-600 text-white rounded-3xl flex items-center justify-center shadow-2xl border-4 border-indigo-100">
                  <Workflow size={32} />
                </div>
                <h4 className="font-bold text-xs uppercase tracking-widest text-indigo-600">n8n Engine</h4>
                <p className="text-[9px] text-gray-400 uppercase font-bold tracking-tighter">Workflow Controller</p>
              </div>
              <div className="hidden md:block h-px bg-gray-200 flex-1" />
              <div className="flex flex-col items-center gap-4 text-center w-full md:w-1/4">
                <div className="h-20 w-20 bg-green-500 text-white rounded-3xl flex items-center justify-center shadow-2xl">
                  <Globe size={32} />
                </div>
                <h4 className="font-bold text-xs uppercase tracking-widest">Marketplace</h4>
              </div>
            </div>
            <div className="mt-16 p-8 bg-indigo-50/50 rounded-[2.5rem] border border-indigo-100 flex items-center gap-6">
              <div className="bg-white p-4 rounded-2xl shadow-sm text-indigo-600"><Zap /></div>
              <div>
                <h3 className="text-lg font-bold text-indigo-900">n8n Webhook Advantage</h3>
                <p className="text-sm text-indigo-700/70 leading-relaxed">
                  By connecting n8n, every purchase can automatically trigger a sequence: 
                  <strong> Store Order → Send Email → Add to CRM → Notify CJ Dropshipping.</strong>
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'integrations' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-in slide-in-from-bottom-4 duration-500">
          <div className="bg-white border border-gray-100 p-10 rounded-[2.5rem] shadow-xl space-y-8">
            <h2 className="text-2xl font-display flex items-center gap-3">
              <CreditCard className="text-indigo-600" /> Payment Gateways
            </h2>
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Stripe Secret Key</label>
                <input type="password" placeholder="sk_live_..." className="w-full px-5 py-4 bg-gray-50 border-none rounded-2xl text-sm" value={apiConfig.stripeKey} onChange={(e) => setApiConfig({...apiConfig, stripeKey: e.target.value})} />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">PayPal Client ID</label>
                <input type="text" placeholder="Abc123_..." className="w-full px-5 py-4 bg-gray-50 border-none rounded-2xl text-sm" value={apiConfig.paypalId} onChange={(e) => setApiConfig({...apiConfig, paypalId: e.target.value})} />
              </div>
            </div>
          </div>

          <div className="bg-black text-white p-10 rounded-[2.5rem] shadow-2xl space-y-8">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-display flex items-center gap-3">
                <Workflow className="text-indigo-400" /> n8n Automation
              </h2>
              <div className="flex items-center gap-2">
                <span className="text-[8px] font-bold uppercase text-gray-400">Auto-Sync</span>
                <button 
                  onClick={() => setApiConfig({...apiConfig, isAutomationEnabled: !apiConfig.isAutomationEnabled})}
                  className={`w-10 h-5 rounded-full transition-colors relative ${apiConfig.isAutomationEnabled ? 'bg-indigo-600' : 'bg-gray-600'}`}
                >
                  <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${apiConfig.isAutomationEnabled ? 'left-6' : 'left-1'}`} />
                </button>
              </div>
            </div>
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Webhook URL (n8n)</label>
                <input 
                  type="text" 
                  placeholder="https://your-n8n.com/webhook/..." 
                  className="w-full px-5 py-4 bg-white/10 border-none rounded-2xl text-sm text-white focus:ring-1 focus:ring-indigo-400"
                  value={apiConfig.n8nWebhookUrl}
                  onChange={(e) => setApiConfig({...apiConfig, n8nWebhookUrl: e.target.value})}
                />
              </div>
              <button 
                onClick={handleTestN8n}
                disabled={isTestingN8n}
                className="w-full py-4 border border-indigo-500/30 rounded-2xl text-[10px] font-bold uppercase tracking-widest text-indigo-400 hover:bg-indigo-500/10 flex items-center justify-center gap-2"
              >
                {isTestingN8n ? <Activity className="animate-spin" size={14} /> : <Zap size={14} />}
                Test n8n Handshake
              </button>
            </div>
            <div className="pt-4 border-t border-white/5 space-y-4">
               <h3 className="text-xs font-bold uppercase text-indigo-400 flex items-center gap-2"><Truck size={14} /> CJ Dropshipping API</h3>
               <input 
                  type="password" placeholder="CJ-Access-Token" 
                  className="w-full px-5 py-4 bg-white/10 border-none rounded-2xl text-sm"
                  value={apiConfig.cjDropshippingKey}
                  onChange={(e) => setApiConfig({...apiConfig, cjDropshippingKey: e.target.value})}
               />
            </div>
          </div>
        </div>
      )}

      {activeTab === 'moderation' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 animate-in fade-in duration-300">
           <div className="bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm p-8">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2"><Users size={20} className="text-blue-600" /> Pending Vendors</h3>
              {pendingUsers.length === 0 ? <p className="text-center py-10 text-gray-400 italic text-sm">No pending approvals.</p> : 
                pendingUsers.map(u => (
                  <div key={u.id} className="p-4 bg-gray-50 rounded-xl mb-4 flex justify-between items-center">
                    <div><p className="text-sm font-bold">{u.name}</p><p className="text-[10px] text-gray-400">{u.email}</p></div>
                    <button onClick={() => onApproveUser(u.id)} className="p-2 bg-green-100 text-green-600 rounded-lg"><Check size={16} /></button>
                  </div>
                ))
              }
           </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
