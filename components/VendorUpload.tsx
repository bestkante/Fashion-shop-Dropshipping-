
import React, { useState } from 'react';
import { Upload, Plus, X, Tag, DollarSign, Image as ImageIcon } from 'lucide-react';
import { Category, ProductStatus } from '../types';

interface VendorUploadProps {
  onUpload: (data: any) => void;
}

const VendorUpload: React.FC<VendorUploadProps> = ({ onUpload }) => {
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    category: Category.WOMEN,
    description: '',
    imageUrl: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpload({
      ...formData,
      id: 'p-' + Math.random().toString(36).substr(2, 9),
      price: parseFloat(formData.price),
      images: [formData.imageUrl || 'https://picsum.photos/seed/newproduct/800/1000'],
      sizes: ['S', 'M', 'L'],
      colors: ['Default'],
      rating: 5.0,
      status: ProductStatus.PENDING
    });
    alert("Product submitted! It will appear in the store after admin approval.");
    setFormData({ name: '', price: '', category: Category.WOMEN, description: '', imageUrl: '' });
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-display text-gray-900 mb-4">Upload New Product</h1>
        <p className="text-gray-500">Your products are moderated to ensure quality standards.</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white border border-gray-100 p-10 rounded-[2.5rem] shadow-xl space-y-8">
        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Product Title</label>
            <div className="relative">
              <Tag size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" />
              <input 
                type="text" required
                className="w-full pl-12 pr-4 py-4 bg-gray-50 border-none rounded-2xl text-sm focus:ring-2 focus:ring-black"
                placeholder="Ex: Minimalist Linen Shirt"
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Price ($)</label>
              <div className="relative">
                <DollarSign size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" />
                <input 
                  type="number" required
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 border-none rounded-2xl text-sm focus:ring-2 focus:ring-black"
                  placeholder="99.00"
                  value={formData.price}
                  onChange={e => setFormData({...formData, price: e.target.value})}
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Category</label>
              <select 
                className="w-full px-5 py-4 bg-gray-50 border-none rounded-2xl text-sm focus:ring-2 focus:ring-black"
                value={formData.category}
                onChange={e => setFormData({...formData, category: e.target.value as Category})}
              >
                {Object.values(Category).map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Image URL</label>
            <div className="relative">
              <ImageIcon size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" />
              <input 
                type="url"
                className="w-full pl-12 pr-4 py-4 bg-gray-50 border-none rounded-2xl text-sm focus:ring-2 focus:ring-black"
                placeholder="https://images.unsplash.com/..."
                value={formData.imageUrl}
                onChange={e => setFormData({...formData, imageUrl: e.target.value})}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Description</label>
            <textarea 
              required rows={4}
              className="w-full px-5 py-4 bg-gray-50 border-none rounded-2xl text-sm focus:ring-2 focus:ring-black"
              placeholder="Tell customers about your product..."
              value={formData.description}
              onChange={e => setFormData({...formData, description: e.target.value})}
            />
          </div>
        </div>

        <button 
          type="submit"
          className="w-full py-5 bg-black text-white rounded-2xl font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-2 hover:bg-gray-800 transition-all shadow-xl shadow-gray-200"
        >
          <Upload size={18} /> Submit for Approval
        </button>
      </form>
    </div>
  );
};

export default VendorUpload;
