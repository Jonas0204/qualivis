import { http } from '../../lib/http';
import type { Invoice, InvoiceInput } from './types';

export const fetchInvoices = () => http.get<Invoice[]>('/api/invoices');
export const fetchInvoice = (id: string) => http.get<Invoice>('/api/invoices/' + id);
export const saveInvoice = (id: string, input: InvoiceInput) =>
  http.put<Invoice>('/api/invoices/' + id, input);
export const deleteInvoice = (id: string) => http.delete('/api/invoices/' + id);
