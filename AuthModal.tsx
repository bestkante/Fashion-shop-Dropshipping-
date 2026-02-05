
import React, { useState } from 'react';
import { X, Lock, Mail, User as UserIcon, ArrowRight, Loader2, ShieldCheck, ArrowLeft } from 'lucide-react';
import { UserRole, User, UserStatus } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (user: User) => void;
}

const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onLogin }) => {
  const [mode, setMode] = useState<'login' | 'register' | 'forgot'>('login');
  const [role, setRole] = useState<UserRole>(UserRole.VENDOR);
  const [formData, setFormData] = useState({ email: '', password: '', name: '' });
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      if (mode === 'login') {
        if (formData.email === 'admin@vogue.ai' && formData.password === 'admin123') {
          onLogin({
            id: 'admin-1',
            email: 'admin@vogue.ai',
            name: 'VOGUE Admin',
            role: UserRole.ADMIN,
            status: UserStatus.APPROVED
          });
        } else {
          onLogin({
            id: 'vendor-' + Math.random().toString(36).substr(2, 9),
            email: formData.email,
            name: formData.name || 'Vendor User',
            role: UserRole.VENDOR,
            status: UserStatus.APPROVED 
          });
        }
      } else if (mode === 'register') {
        alert("Registration submitted! Admin must approve your account.");
        onClose();
      } else {
        alert("Password recovery link sent to " + formData.email);
        setMode('login');
      }
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden p-8 animate-in zoom-in-95 duration-200">
        <button onClick={onClose} className="absolute top-6 right-6 text-gray-400 hover:text-black">
          <X size={20} />
        </button>

        <div className="text-center mb-8">
          <h2 className="text-3xl font-display mb-2">
            {mode === 'login' ? 'Welcome Back' : mode === 'register' ? 'Join VOGUE AI' : 'Recover Access'}
          </h2>
          <p className="text-sm text-gray-500">
            {mode === 'login' ? 'Access your fashion enterprise' : mode === 'register' ? 'Start your business today' : 'Enter your email to reset password'}
          </p>
        </div>

        {mode === 'login' && (
          <button 
            onClick={() => setFormData({ email: 'admin@vogue.ai', password: 'admin123', name: 'Admin' })}
            className="w-full mb-6 p-4 bg-indigo-50 border border-indigo-100 rounded-2xl flex items-center gap-3 group hover:bg-indigo-100 transition-all text-left"
          >
            <div className="bg-indigo-600 text-white p-2 rounded-lg group-hover:scale-110 transition-transform">
              <ShieldCheck size={18} />
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-indigo-600">Quick Access</p>
              <p className="text-xs text-indigo-900 font-medium">Use Admin Credentials</p>
            </div>
          </button>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'register' && (
            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Full Name</label>
              <div className="relative">
                <UserIcon size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" />
                <input 
                  type="text" required
                  className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border-none rounded-xl text-sm"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                />
              </div>
            </div>
          )}

          <div className="space-y-1">
            <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Email Address</label>
            <div className="relative">
              <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" />
              <input 
                type="email" required
                className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border-none rounded-xl text-sm"
                value={formData.email}
                onChange={e => setFormData({...formData, email: e.target.value})}
              />
            </div>
          </div>

          {mode !== 'forgot' && (
            <div className="space-y-1">
              <div className="flex justify-between items-center ml-1">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Password</label>
                {mode === 'login' && (
                  <button type="button" onClick={() => setMode('forgot')} className="text-[9px] font-bold uppercase text-indigo-600">Forgot?</button>
                )}
              </div>
              <div className="relative">
                <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" />
                <input 
                  type="password" required
                  className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border-none rounded-xl text-sm"
                  value={formData.password}
                  onChange={e => setFormData({...formData, password: e.target.value})}
                />
              </div>
            </div>
          )}

          <button 
            type="submit"
            disabled={isLoading}
            className="w-full py-4 mt-6 bg-black text-white rounded-xl font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-2"
          >
            {isLoading ? <Loader2 size={16} className="animate-spin" /> : mode === 'forgot' ? 'Send Link' : (mode === 'login' ? 'Sign In' : 'Join Now')}
            {!isLoading && <ArrowRight size={16} />}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-gray-100 text-center">
          {mode === 'forgot' ? (
            <button onClick={() => setMode('login')} className="text-xs font-bold uppercase tracking-widest text-gray-400 flex items-center justify-center gap-2 mx-auto">
              <ArrowLeft size={14} /> Back to Sign In
            </button>
          ) : (
            <p className="text-xs text-gray-500">
              {mode === 'login' ? "Don't have an account?" : "Already have an account?"}
              <button 
                onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
                className="ml-2 font-bold text-black uppercase tracking-widest underline decoration-indigo-200 underline-offset-4"
              >
                {mode === 'login' ? 'Join Now' : 'Sign In'}
              </button>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
