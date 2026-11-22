import { http } from '../../lib/http';
import type { Review, ReviewInput } from './types';

export const fetchReviews = () => http.get<Review[]>('/api/reviews');
export const fetchReview = (id: string) => http.get<Review>('/api/reviews/' + id);
export const saveReview = (id: string, input: ReviewInput) =>
  http.put<Review>('/api/reviews/' + id, input);
export const deleteReview = (id: string) => http.delete('/api/reviews/' + id);
