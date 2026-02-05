
import React from 'react';
import { DollarSign, Package, TrendingUp, Users, ShoppingCart, ArrowUpRight } from 'lucide-react';
import { Product } from '../types';

interface VendorDashboardProps {
  importedProducts: Product[];
  salesCount: number;
  totalEarnings: number;
}

const VendorDashboard: React.FC<VendorDashboardProps> = ({ importedProducts, salesCount, totalEarnings }) => {
  const stats = [
    { label: 'Total Earnings', value: `$${totalEarnings.toLocaleString()}`, icon: DollarSign, color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'Products Imported', value: importedProducts.length.toString(), icon: Package, color: 'text-indigo-600', bg: 'bg-indigo-50' },
    { label: 'Active Orders', value: salesCount.toString(), icon: ShoppingCart, color: 'text-orange-600', bg: 'bg-orange-50' },
    { label: 'Store Visitors', value: '1,284', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-display text-gray-900">Your Business Performance</h1>
        <p className="text-gray-500 mt-2">Track your dropshipping store success and commission earnings.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white border border-gray-100 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div className={`${stat.bg} ${stat.color} p-3 rounded-xl`}>
                <stat.icon size={24} />
              </div>
              <span className="flex items-center text-[10px] font-bold text-green-600 bg-green-50 px-2 py-1 rounded-full uppercase">
                <ArrowUpRight size={10} className="mr-1" /> 12%
              </span>
            </div>
            <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-1">{stat.label}</p>
            <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 bg-white border border-gray-100 rounded-3xl overflow-hidden">
          <div className="p-8 border-b border-gray-50 flex justify-between items-center">
            <h2 className="text-xl font-bold text-gray-900">Recent Sales Activity</h2>
            <button className="text-xs font-bold uppercase text-indigo-600 hover:text-indigo-700">View All</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50 text-[10px] uppercase tracking-widest text-gray-400">
                  <th className="px-8 py-4 font-bold">Product</th>
                  <th className="px-8 py-4 font-bold">Commission</th>
                  <th className="px-8 py-4 font-bold">Date</th>
                  <th className="px-8 py-4 font-bold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {[1, 2, 3].map((sale) => (
                  <tr key={sale} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-lg bg-gray-100" />
                        <div>
                          <p className="text-sm font-bold text-gray-900">Imported Item #{sale}</p>
                          <p className="text-[10px] text-gray-400 uppercase">Order #429{sale}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6 text-sm font-bold text-green-600">+$24.00</td>
                    <td className="px-8 py-6 text-sm text-gray-500">2h ago</td>
                    <td className="px-8 py-6">
                      <span className="inline-block px-3 py-1 rounded-full bg-orange-50 text-orange-600 text-[10px] font-bold uppercase">Processing</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-black text-white p-8 rounded-3xl flex flex-col justify-between">
          <div>
            <h2 className="text-2xl font-display mb-4">Elite Vendor Status</h2>
            <p className="text-gray-400 text-sm leading-relaxed mb-8">
              Reach $5,000 in total commissions to unlock the "Elite Vendor" badge and get access to exclusive, higher-margin dropshipping products.
            </p>
            <div className="space-y-4">
              <div className="flex justify-between text-xs font-bold uppercase">
                <span>Progress</span>
                <span>{Math.round((totalEarnings / 5000) * 100)}%</span>
              </div>
              <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-purple-500 to-indigo-500 transition-all duration-1000" 
                  style={{ width: `${(totalEarnings / 5000) * 100}%` }}
                />
              </div>
            </div>
          </div>
          <button className="mt-12 w-full py-4 bg-white text-black rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-gray-100 transition-all">
            Upgrade Store Plan
          </button>
        </div>
      </div>
    </div>
  );
};

export default VendorDashboard;
