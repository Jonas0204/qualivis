import { http } from '../../lib/http';
import type { Customer, CustomerInput } from './types';

export const fetchCustomers = () => http.get<Customer[]>('/api/customers');
export const fetchCustomer = (id: string) => http.get<Customer>('/api/customers/' + id);
export const saveCustomer = (id: string, input: CustomerInput) =>
  http.put<Customer>('/api/customers/' + id, input);
export const deleteCustomer = (id: string) => http.delete('/api/customers/' + id);
