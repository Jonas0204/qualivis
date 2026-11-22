import { http } from '../../lib/http';
import type { Order, OrderInput } from './types';

export const fetchOrders = () => http.get<Order[]>('/api/orders');
export const fetchOrder = (id: string) => http.get<Order>('/api/orders/' + id);
export const saveOrder = (id: string, input: OrderInput) =>
  http.put<Order>('/api/orders/' + id, input);
export const deleteOrder = (id: string) => http.delete('/api/orders/' + id);
