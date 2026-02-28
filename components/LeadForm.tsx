
import React, { useState } from 'react';
import { CustomerDetails } from '../types';
import { translations, Language } from '../utils/translations';
import { User, Phone, ArrowRight } from 'lucide-react';

interface LeadFormProps {
  language: Language;
  onSubmit: (details: CustomerDetails) => void;
}

export const LeadForm: React.FC<LeadFormProps> = ({ language, onSubmit }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const t = translations[language];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && phone) {
      onSubmit({ name, phone });
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-xl border border-indigo-100 p-6 max-w-md mx-auto mt-6 animate-fade-in-up">
      <div className="text-center mb-6">
        <h3 className="text-xl font-bold text-slate-900 mb-2">{t.leadForm.title}</h3>
        <p className="text-sm text-slate-500">{t.leadForm.subtitle}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">{t.leadForm.nameLabel}</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <User size={18} className="text-slate-400" />
            </div>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="pl-10 w-full rounded-lg border border-slate-300 py-2.5 px-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
              placeholder="e.g. John Doe"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">{t.leadForm.phoneLabel}</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Phone size={18} className="text-slate-400" />
            </div>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="pl-10 w-full rounded-lg border border-slate-300 py-2.5 px-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
              placeholder="e.g. 0123456789"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-all shadow-lg hover:shadow-indigo-500/30"
        >
          {t.leadForm.submitBtn} <ArrowRight size={18} />
        </button>
        
        <p className="text-xs text-center text-slate-400 mt-4">
          {t.leadForm.privacyNote}
        </p>
      </form>
    </div>
  );
};
