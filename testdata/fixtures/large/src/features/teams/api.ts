import { http } from '../../lib/http';
import type { Team, TeamInput } from './types';

export const fetchTeams = () => http.get<Team[]>('/api/teams');
export const fetchTeam = (id: string) => http.get<Team>('/api/teams/' + id);
export const saveTeam = (id: string, input: TeamInput) =>
  http.put<Team>('/api/teams/' + id, input);
export const deleteTeam = (id: string) => http.delete('/api/teams/' + id);
