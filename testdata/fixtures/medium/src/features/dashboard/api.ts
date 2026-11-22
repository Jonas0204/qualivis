import { http } from '../../lib/http';
import type { Widget, WidgetInput } from './types';

export const fetchWidgets = () => http.get<Widget[]>('/api/dashboard');
export const fetchWidget = (id: string) => http.get<Widget>('/api/dashboard/' + id);
export const saveWidget = (id: string, input: WidgetInput) =>
  http.put<Widget>('/api/dashboard/' + id, input);
export const deleteWidget = (id: string) => http.delete('/api/dashboard/' + id);
