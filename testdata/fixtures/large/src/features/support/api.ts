import { http } from '../../lib/http';
import type { Ticket, TicketInput } from './types';

export const fetchTickets = () => http.get<Ticket[]>('/api/support');
export const fetchTicket = (id: string) => http.get<Ticket>('/api/support/' + id);
export const saveTicket = (id: string, input: TicketInput) =>
  http.put<Ticket>('/api/support/' + id, input);
export const deleteTicket = (id: string) => http.delete('/api/support/' + id);
