import { Lead } from '../types';

// URL Google Apps Script Web App anda.
const GOOGLE_SCRIPT_URL = (import.meta as any).env?.VITE_GOOGLE_SCRIPT_URL || "https://script.google.com/macros/s/AKfycbxKazIABLgKLRrMOzISVna0O3R_5Qblgp8U4lZrglZaU14PkuF2t3rfwW1lYouZQAaZnA/exec";

// Fallback LocalStorage (Akan digunakan jika URL tiada atau offline)
const fallbackToLocal = {
  save: (lead: Lead) => {
    const leads = JSON.parse(localStorage.getItem('leads') || '[]');
    leads.push(lead);
    localStorage.setItem('leads', JSON.stringify(leads));
  },
  get: (): Lead[] => {
    try {
      return JSON.parse(localStorage.getItem('leads') || '[]').sort((a: Lead, b: Lead) => b.createdAt - a.createdAt);
    } catch {
      return [];
    }
  },
  update: (id: string, status: Lead['status']) => {
    const leads = JSON.parse(localStorage.getItem('leads') || '[]');
    const updated = leads.map((l: Lead) => l.id === id ? { ...l, status } : l);
    localStorage.setItem('leads', JSON.stringify(updated));
  }
};

export const saveLead = async (lead: Lead): Promise<void> => {
  if (!GOOGLE_SCRIPT_URL) {
    fallbackToLocal.save(lead);
    return;
  }

  try {
    const response = await fetch(GOOGLE_SCRIPT_URL, {
      method: 'POST',
      body: JSON.stringify({
        action: 'create',
        data: lead
      })
    });

    const result = await response.json();
    if (result.status !== 'success') {
      throw new Error(result.message || 'Failed to save to Sheet');
    }
  } catch (error) {
    console.warn("API Error (saveLead):", error);
    fallbackToLocal.save(lead);
  }
};

export interface GetLeadsResult {
  leads: Lead[];
  isOffline: boolean;
}

export const getLeads = async (accessCode: string): Promise<GetLeadsResult> => {
  if (!GOOGLE_SCRIPT_URL) {
    return { leads: fallbackToLocal.get(), isOffline: true };
  }

  try {
    // Menggunakan POST untuk bacaan data lebih stabil di sesetengah browser/network
    // berbanding GET yang mungkin dicache atau disekat.
    const response = await fetch(GOOGLE_SCRIPT_URL, {
      method: 'POST',
      redirect: "follow", // Penting untuk ikut redirect Google
      body: JSON.stringify({
        action: 'read',
        auth: accessCode
      })
    });

    if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
    }

    const text = await response.text();
    
    let result;
    try {
        result = JSON.parse(text);
    } catch (e) {
        console.error("Failed to parse JSON response:", text);
        throw new Error("Invalid JSON response from server");
    }

    if (result.status === 'error' && result.message === 'Unauthorized Access') {
      throw new Error("Unauthorized");
    }

    if (result.status !== 'success') {
      throw new Error('Server Error: ' + (result.message || 'Unknown'));
    }

    return { leads: result.data, isOffline: false };
  } catch (error) {
    if ((error as Error).message === "Unauthorized") {
      throw error;
    }
    console.warn("API Error (getLeads):", error);
    return { leads: fallbackToLocal.get(), isOffline: true };
  }
};

export const updateLeadStatus = async (id: string, status: Lead['status'], accessCode: string): Promise<void> => {
  if (!GOOGLE_SCRIPT_URL) {
    fallbackToLocal.update(id, status);
    return;
  }

  try {
    const response = await fetch(GOOGLE_SCRIPT_URL, {
      method: 'POST',
      redirect: "follow",
      body: JSON.stringify({
        action: 'update',
        auth: accessCode,
        id: id,
        status: status
      })
    });

    const result = await response.json();
    if (result.status !== 'success') {
      throw new Error('Failed to update status');
    }
  } catch (error) {
    console.error("API Error (updateLeadStatus):", error);
    fallbackToLocal.update(id, status);
  }
};