import { http } from '../../lib/http';
import type { Role, RoleInput } from './types';

export const fetchRoles = () => http.get<Role[]>('/api/permissions');
export const fetchRole = (id: string) => http.get<Role>('/api/permissions/' + id);
export const saveRole = (id: string, input: RoleInput) =>
  http.put<Role>('/api/permissions/' + id, input);
export const deleteRole = (id: string) => http.delete('/api/permissions/' + id);
