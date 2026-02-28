import React from 'react';
import { Quotation } from '../types';
import { Clock, FileText, Send } from 'lucide-react';
import { translations, Language } from '../utils/translations';

interface QuotationCardProps {
  quotation: Quotation;
  language: Language;
}

export const QuotationCard: React.FC<QuotationCardProps> = ({ quotation, language }) => {
  const whatsappNumber = "60122211478";
  const t = translations[language];
  
  const generateWhatsAppLink = () => {
    // Generate WhatsApp message based on language or keep generic
    // Keeping it somewhat English/Malay neutral or default to English structure for international compatibility unless customized
    const text = `Hi, I received a quotation from your WebEstimo AI (${language.toUpperCase()}).
    
*Project:* ${quotation.title}
*Estimate:* RM ${quotation.total.toLocaleString()}
*Timeline:* ${quotation.timeline}

I would like to proceed or discuss further.`;
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="w-full max-w-2xl mx-auto mt-6 bg-white rounded-xl shadow-xl border border-slate-200 overflow-hidden animate-fade-in-up">
      {/* Header */}
      <div className="bg-slate-900 px-6 py-8 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <FileText size={120} />
        </div>
        <h2 className="text-2xl font-bold mb-2">{t.quote.title}</h2>
        <p className="text-slate-300 text-sm uppercase tracking-wider font-medium opacity-80">{t.quote.ref}: {Math.random().toString(36).substr(2, 9).toUpperCase()}</p>
      </div>

      {/* Body */}
      <div className="p-6 md:p-8">
        <div className="mb-6">
          <h3 className="text-xl font-bold text-slate-900 mb-2">{quotation.title}</h3>
          <p className="text-slate-600 leading-relaxed">{quotation.summary}</p>
        </div>

        {/* Timeline Badge */}
        <div className="flex items-center gap-2 mb-8">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-sm font-medium">
            <Clock size={14} className="mr-1.5" />
            {t.quote.timeline}: {quotation.timeline}
          </div>
        </div>

        {/* Line Items */}
        <div className="border rounded-lg overflow-hidden mb-8">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500 font-medium border-b">
              <tr>
                <th className="px-4 py-3">{t.quote.desc}</th>
                <th className="px-4 py-3 text-right">{t.quote.amount}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {quotation.lineItems.map((item, idx) => (
                <tr key={idx} className="hover:bg-slate-50/50">
                  <td className="px-4 py-3 text-slate-700">{item.description}</td>
                  <td className="px-4 py-3 text-right font-medium text-slate-900">
                    {item.price.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot className="bg-slate-50 font-bold text-slate-900">
              <tr>
                <td className="px-4 py-4 text-right">{t.quote.total}</td>
                <td className="px-4 py-4 text-right text-lg text-indigo-700">
                  RM {quotation.total.toLocaleString()}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>

        {/* Action Button */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-2">
            <a 
              href={generateWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-8 rounded-lg transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              <Send size={18} />
              {t.quote.whatsapp}
            </a>
            <p className="text-xs text-slate-400 text-center sm:text-left">
              {t.quote.whatsappNote}
            </p>
        </div>
      </div>
    </div>
  );
};