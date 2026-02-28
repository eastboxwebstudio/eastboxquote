
import React, { useState } from 'react';
import { translations, Language } from '../utils/translations';
import { Lock, ArrowLeft, ShieldCheck } from 'lucide-react';

interface AdminLoginProps {
  language: Language;
  onLogin: (code: string) => void;
  onBack: () => void;
}

export const AdminLogin: React.FC<AdminLoginProps> = ({ language, onLogin, onBack }) => {
  const [code, setCode] = useState('');
  const [error, setError] = useState(false);
  const t = translations[language];

  // We only do a preliminary check here for UX. 
  // The REAL security happens on the server (Cloudflare Worker) which also checks this code.
  const ACCESS_CODE_CHECK = "888888"; 

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (code === ACCESS_CODE_CHECK) {
      onLogin(code); // Pass code up to be used as API Key
    } else {
      setError(true);
      setCode('');
      setTimeout(() => setError(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md">
        <button 
          onClick={onBack} 
          className="mb-6 flex items-center gap-2 text-slate-500 hover:text-indigo-600 transition-colors"
        >
          <ArrowLeft size={20} />
          {language === 'en' ? 'Back to Home' : 'Kembali ke Utama'}
        </button>

        <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden animate-fade-in-up">
          <div className="bg-slate-900 p-8 text-center">
            <div className="inline-flex p-3 bg-indigo-500/20 rounded-full mb-4">
              <ShieldCheck size={32} className="text-indigo-400" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">{t.admin.loginTitle}</h2>
            <p className="text-slate-400 text-sm">{t.admin.loginSubtitle}</p>
          </div>

          <div className="p-8">
            <form onSubmit={handleSubmit}>
              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  {t.admin.accessCodeLabel}
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock size={18} className="text-slate-400" />
                  </div>
                  <input
                    type="password"
                    maxLength={6}
                    value={code}
                    onChange={(e) => {
                      if (/^\d*$/.test(e.target.value)) {
                        setCode(e.target.value);
                      }
                    }}
                    className={`pl-10 w-full text-center tracking-[0.5em] text-xl font-bold rounded-lg border py-3 px-3 focus:outline-none focus:ring-2 transition-all ${
                      error 
                        ? 'border-red-300 focus:ring-red-500 text-red-600 bg-red-50' 
                        : 'border-slate-300 focus:ring-indigo-500 text-slate-800'
                    }`}
                    placeholder="••••••"
                    autoFocus
                  />
                </div>
                {error && (
                  <p className="text-red-500 text-xs mt-2 text-center font-medium animate-pulse">
                    {t.admin.invalidCode}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-lg transition-all shadow-lg hover:shadow-indigo-500/30 flex justify-center items-center gap-2"
              >
                {t.admin.loginBtn}
              </button>
            </form>
            
            <p className="text-center text-xs text-slate-400 mt-6">
              Protected Area. Authorized Personnel Only.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
