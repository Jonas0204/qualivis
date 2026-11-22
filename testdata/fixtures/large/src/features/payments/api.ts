import { http } from '../../lib/http';
import type { Payment, PaymentInput } from './types';

export const fetchPayments = () => http.get<Payment[]>('/api/payments');
export const fetchPayment = (id: string) => http.get<Payment>('/api/payments/' + id);
export const savePayment = (id: string, input: PaymentInput) =>
  http.put<Payment>('/api/payments/' + id, input);
export const deletePayment = (id: string) => http.delete('/api/payments/' + id);
