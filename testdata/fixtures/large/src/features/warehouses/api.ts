import { http } from '../../lib/http';
import type { Warehouse, WarehouseInput } from './types';

export const fetchWarehouses = () => http.get<Warehouse[]>('/api/warehouses');
export const fetchWarehouse = (id: string) => http.get<Warehouse>('/api/warehouses/' + id);
export const saveWarehouse = (id: string, input: WarehouseInput) =>
  http.put<Warehouse>('/api/warehouses/' + id, input);
export const deleteWarehouse = (id: string) => http.delete('/api/warehouses/' + id);
