import { http } from '../../lib/http';
import type { Shipment, ShipmentInput } from './types';

export const fetchShipments = () => http.get<Shipment[]>('/api/shipping');
export const fetchShipment = (id: string) => http.get<Shipment>('/api/shipping/' + id);
export const saveShipment = (id: string, input: ShipmentInput) =>
  http.put<Shipment>('/api/shipping/' + id, input);
export const deleteShipment = (id: string) => http.delete('/api/shipping/' + id);
