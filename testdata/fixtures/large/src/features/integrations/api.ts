import { http } from '../../lib/http';
import type { Integration, IntegrationInput } from './types';

export const fetchIntegrations = () => http.get<Integration[]>('/api/integrations');
export const fetchIntegration = (id: string) => http.get<Integration>('/api/integrations/' + id);
export const saveIntegration = (id: string, input: IntegrationInput) =>
  http.put<Integration>('/api/integrations/' + id, input);
export const deleteIntegration = (id: string) => http.delete('/api/integrations/' + id);
