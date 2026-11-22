import { http } from '../../lib/http';
import type { ReturnRequest, ReturnRequestInput } from './types';

export const fetchReturnRequests = () => http.get<ReturnRequest[]>('/api/returns');
export const fetchReturnRequest = (id: string) => http.get<ReturnRequest>('/api/returns/' + id);
export const saveReturnRequest = (id: string, input: ReturnRequestInput) =>
  http.put<ReturnRequest>('/api/returns/' + id, input);
export const deleteReturnRequest = (id: string) => http.delete('/api/returns/' + id);
