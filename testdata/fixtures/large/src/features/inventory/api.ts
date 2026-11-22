import { http } from '../../lib/http';
import type { StockItem, StockItemInput } from './types';

export const fetchStockItems = () => http.get<StockItem[]>('/api/inventory');
export const fetchStockItem = (id: string) => http.get<StockItem>('/api/inventory/' + id);
export const saveStockItem = (id: string, input: StockItemInput) =>
  http.put<StockItem>('/api/inventory/' + id, input);
export const deleteStockItem = (id: string) => http.delete('/api/inventory/' + id);
