import { http } from '../../lib/http';
import type { Category, CategoryInput } from './types';

export const fetchCategories = () => http.get<Category[]>('/api/catalog');
export const fetchCategory = (id: string) => http.get<Category>('/api/catalog/' + id);
export const saveCategory = (id: string, input: CategoryInput) =>
  http.put<Category>('/api/catalog/' + id, input);
export const deleteCategory = (id: string) => http.delete('/api/catalog/' + id);
