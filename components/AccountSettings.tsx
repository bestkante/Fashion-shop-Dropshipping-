
import React, { useState } from 'react';
import { User, Shield, Lock, Mail, User as UserIcon, Check, Loader2 } from 'lucide-react';

interface AccountSettingsProps {
  user: User | null;
  onUpdate: (data: any) => void;
}

const AccountSettings: React.FC<AccountSettingsProps> = ({ user, onUpdate }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [passwords, setPasswords] = useState({ current: '', new: '', confirm: '' });

  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwords.new !== passwords.confirm) return alert("Passwords do not match");
    
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setSuccess(true);
      setPasswords({ current: '', new: '', confirm: '' });
      setTimeout(() => setSuccess(false), 3000);
    }, 1500);
  };

  if (!user) return null;

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="flex items-center gap-4 mb-12">
        <div className="p-4 bg-black text-white rounded-3xl">
          <Shield size={32} />
        </div>
        <div>
          <h1 className="text-4xl font-display text-gray-900">Security & Account</h1>
          <p className="text-gray-500 mt-1 uppercase tracking-widest text-[10px] font-bold">Manage your VOGUE AI credentials</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white border border-gray-100 p-8 rounded-3xl shadow-sm">
            <h3 className="text-sm font-bold uppercase tracking-widest mb-6 border-b border-gray-50 pb-4">Profile Info</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-sm">
                <UserIcon size={16} className="text-gray-400" />
                <span className="text-gray-900 font-medium">{user.name}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Mail size={16} className="text-gray-400" />
                <span className="text-gray-900 font-medium">{user.email}</span>
              </div>
              <div className="pt-4">
                <span className="inline-block px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-[8px] font-bold uppercase tracking-widest">
                  Verified {user.role}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          <form onSubmit={handlePasswordChange} className="bg-white border border-gray-100 p-10 rounded-[2.5rem] shadow-xl space-y-8">
            <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <Lock size={20} className="text-indigo-600" /> Update Password
            </h3>
            
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Current Password</label>
                <input 
                  type="password" required
                  className="w-full px-5 py-4 bg-gray-50 border-none rounded-2xl text-sm focus:ring-2 focus:ring-black"
                  value={passwords.current}
                  onChange={e => setPasswords({...passwords, current: e.target.value})}
                />
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">New Password</label>
                  <input 
                    type="password" required
                    className="w-full px-5 py-4 bg-gray-50 border-none rounded-2xl text-sm focus:ring-2 focus:ring-black"
                    value={passwords.new}
                    onChange={e => setPasswords({...passwords, new: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Confirm New</label>
                  <input 
                    type="password" required
                    className="w-full px-5 py-4 bg-gray-50 border-none rounded-2xl text-sm focus:ring-2 focus:ring-black"
                    value={passwords.confirm}
                    onChange={e => setPasswords({...passwords, confirm: e.target.value})}
                  />
                </div>
              </div>
            </div>

            <button 
              type="submit"
              disabled={isLoading}
              className={`w-full py-5 rounded-2xl font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-2 transition-all shadow-xl ${
                success ? 'bg-green-600 text-white' : 'bg-black text-white hover:bg-gray-800'
              }`}
            >
              {isLoading ? <Loader2 className="animate-spin" size={18} /> : success ? <><Check size={18} /> Password Updated</> : 'Secure Account'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AccountSettings;
