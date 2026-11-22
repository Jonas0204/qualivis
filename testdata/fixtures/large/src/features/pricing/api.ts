import { http } from '../../lib/http';
import type { PriceList, PriceListInput } from './types';

export const fetchPriceLists = () => http.get<PriceList[]>('/api/pricing');
export const fetchPriceList = (id: string) => http.get<PriceList>('/api/pricing/' + id);
export const savePriceList = (id: string, input: PriceListInput) =>
  http.put<PriceList>('/api/pricing/' + id, input);
export const deletePriceList = (id: string) => http.delete('/api/pricing/' + id);
