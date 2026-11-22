import { http } from '../../lib/http';
import type { Setting, SettingInput } from './types';

export const fetchSettings = () => http.get<Setting[]>('/api/settings');
export const fetchSetting = (id: string) => http.get<Setting>('/api/settings/' + id);
export const saveSetting = (id: string, input: SettingInput) =>
  http.put<Setting>('/api/settings/' + id, input);
export const deleteSetting = (id: string) => http.delete('/api/settings/' + id);
