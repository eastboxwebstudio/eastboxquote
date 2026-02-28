
export interface LineItem {
  description: string;
  price: number;
}

export interface Quotation {
  title: string;
  summary: string;
  lineItems: LineItem[];
  total: number;
  currency: string;
  timeline: string;
}

export interface AIResponse {
  status: 'NEEDS_INFO' | 'COMPLETE';
  questions?: string[]; // Present if status is NEEDS_INFO
  quotation?: Quotation; // Present if status is COMPLETE
  message: string; // A conversational message to the user
}

export interface Message {
  role: 'user' | 'assistant';
  content: string | AIResponse;
  timestamp: number;
}

export interface CustomerDetails {
  name: string;
  phone: string;
}

export interface Lead {
  id: string;
  customer: CustomerDetails;
  quotation: Quotation;
  createdAt: number;
  status: 'new' | 'contacted' | 'closed';
}
