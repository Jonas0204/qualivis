import { http } from '../../lib/http';
import type { Product, ProductInput } from './types';

export const fetchProducts = () => http.get<Product[]>('/api/products');
export const fetchProduct = (id: string) => http.get<Product>('/api/products/' + id);
export const saveProduct = (id: string, input: ProductInput) =>
  http.put<Product>('/api/products/' + id, input);
export const deleteProduct = (id: string) => http.delete('/api/products/' + id);
