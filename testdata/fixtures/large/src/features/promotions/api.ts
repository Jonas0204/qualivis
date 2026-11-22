import { http } from '../../lib/http';
import type { Promotion, PromotionInput } from './types';

export const fetchPromotions = () => http.get<Promotion[]>('/api/promotions');
export const fetchPromotion = (id: string) => http.get<Promotion>('/api/promotions/' + id);
export const savePromotion = (id: string, input: PromotionInput) =>
  http.put<Promotion>('/api/promotions/' + id, input);
export const deletePromotion = (id: string) => http.delete('/api/promotions/' + id);
