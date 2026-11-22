import { http } from '../../lib/http';
import type { Member, MemberInput } from './types';

export const fetchMembers = () => http.get<Member[]>('/api/users');
export const fetchMember = (id: string) => http.get<Member>('/api/users/' + id);
export const saveMember = (id: string, input: MemberInput) =>
  http.put<Member>('/api/users/' + id, input);
export const deleteMember = (id: string) => http.delete('/api/users/' + id);
