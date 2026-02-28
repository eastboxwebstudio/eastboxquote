import React, { useEffect, useState } from 'react';
import { getLeads, updateLeadStatus } from '../services/storage';
import { Lead } from '../types';
import { translations, Language } from '../utils/translations';
import { ArrowLeft, Phone, Search, Clock, Archive, RefreshCw, Sheet, CloudOff, AlertCircle, Database } from 'lucide-react';

interface AdminDashboardProps {
  language: Language;
  onBack: () => void;
  authCode: string; // Security token
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ language, onBack, authCode }) => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [filter, setFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const [isOffline, setIsOffline] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const t = translations[language];

  const fetchLeads = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await getLeads(authCode);
      setLeads(result.leads);
      setIsOffline(result.isOffline);
    } catch (error) {
      console.error(error);
      setError("Authorization failed or critical error.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, [authCode]);

  const handleStatusUpdate = async (id: string, status: Lead['status']) => {
    // Optimistic update
    const previousLeads = [...leads];
    setLeads(prev => prev.map(l => l.id === id ? { ...l, status } : l));
    
    try {
      await updateLeadStatus(id, status, authCode);
    } catch (err) {
      // Revert on error
      setLeads(previousLeads);
      alert("Failed to update status.");
    }
  };

  const filteredLeads = leads.filter(lead => {
    const phone = String(lead.customer.phone || ''); // Safely convert to string
    return (
      lead.customer.name.toLowerCase().includes(filter.toLowerCase()) ||
      phone.includes(filter) ||
      lead.quotation.title.toLowerCase().includes(filter.toLowerCase())
    );
  });

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'new': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'contacted': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'closed': return 'bg-green-100 text-green-700 border-green-200';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <button onClick={onBack} className="p-2 hover:bg-white rounded-full transition-colors border border-transparent hover:border-slate-200">
              <ArrowLeft size={24} className="text-slate-600" />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-slate-900">{t.admin.title}</h1>
              <div className="flex items-center gap-2 mt-1">
                <p className="text-slate-500 text-sm">{t.admin.subtitle}</p>
                {isOffline ? (
                   <span className="bg-orange-100 text-orange-700 text-xs px-2 py-0.5 rounded-full flex items-center gap-1 border border-orange-200">
                     <CloudOff size={10} /> Offline Mode
                   </span>
                ) : (
                   <span className="bg-green-100 text-green-700 text-xs px-2 py-0.5 rounded-full flex items-center gap-1 border border-green-200">
                     <Sheet size={10} /> Google Sheets
                   </span>
                )}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={fetchLeads} className="p-2 text-slate-500 hover:text-indigo-600 transition-colors" title="Refresh">
               <RefreshCw size={20} className={loading ? 'animate-spin' : ''} />
            </button>
            <div className="bg-white px-4 py-2 rounded-lg border border-slate-200 shadow-sm">
              <span className="text-sm font-semibold text-slate-600">{leads.length} {t.admin.totalLeads}</span>
            </div>
          </div>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg flex items-center gap-2">
            <AlertCircle size={20} />
            {error}
          </div>
        )}

        {/* Offline Warning */}
        {isOffline && !error && (
          <div className="mb-6 bg-orange-50 border border-orange-200 text-orange-800 px-4 py-3 rounded-lg flex items-center gap-2 text-sm">
            <Database size={16} />
            Unable to connect to Google Sheets. Showing locally saved data.
          </div>
        )}

        {/* Search Bar */}
        <div className="mb-6 relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search size={20} className="text-slate-400" />
          </div>
          <input
            type="text"
            placeholder={t.admin.searchPlaceholder}
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="pl-10 w-full md:w-96 rounded-lg border border-slate-300 py-2.5 px-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white shadow-sm"
          />
        </div>

        {/* Table */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-200">
                <tr>
                  <th className="px-6 py-4">{t.admin.colDate}</th>
                  <th className="px-6 py-4">{t.admin.colCustomer}</th>
                  <th className="px-6 py-4">{t.admin.colProject}</th>
                  <th className="px-6 py-4 text-right">{t.admin.colAmount}</th>
                  <th className="px-6 py-4 text-center">{t.admin.colStatus}</th>
                  <th className="px-6 py-4 text-center">{t.admin.colAction}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loading ? (
                   <tr>
                     <td colSpan={6} className="px-6 py-12 text-center text-slate-400 italic">
                       Fetching data from Google Sheets...
                     </td>
                   </tr>
                ) : filteredLeads.map((lead) => (
                  <tr key={lead.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4 text-slate-500 whitespace-nowrap">
                      {new Date(lead.createdAt).toLocaleDateString()} <br/>
                      <span className="text-xs">{new Date(lead.createdAt).toLocaleTimeString()}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-semibold text-slate-900">{lead.customer.name}</div>
                      <div className="text-slate-500 flex items-center gap-1 mt-1">
                        <Phone size={12} /> {lead.customer.phone}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-medium text-slate-800">{lead.quotation.title}</div>
                      <div className="text-slate-500 text-xs truncate max-w-[200px]">{lead.quotation.summary}</div>
                    </td>
                    <td className="px-6 py-4 text-right font-bold text-indigo-600 whitespace-nowrap">
                      RM {lead.quotation.total.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(lead.status)}`}>
                        {lead.status.toUpperCase()}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex justify-center gap-2">
                        <a 
                          href={`https://wa.me/${String(lead.customer.phone || '').replace(/[^0-9]/g, '')}`} 
                          target="_blank" 
                          rel="noreferrer"
                          className="p-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-colors"
                          title="WhatsApp Customer"
                        >
                          <Phone size={16} />
                        </a>
                        {lead.status === 'new' && (
                          <button 
                            onClick={() => handleStatusUpdate(lead.id, 'contacted')}
                            className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors"
                            title="Mark as Contacted"
                          >
                            <Clock size={16} />
                          </button>
                        )}
                        {lead.status !== 'closed' && (
                          <button 
                            onClick={() => handleStatusUpdate(lead.id, 'closed')}
                            className="p-2 bg-slate-100 text-slate-600 rounded-lg hover:bg-slate-200 transition-colors"
                            title="Archive/Close"
                          >
                            <Archive size={16} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
                {!loading && filteredLeads.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-6 py-12 text-center text-slate-500">
                      {t.admin.noLeads}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};