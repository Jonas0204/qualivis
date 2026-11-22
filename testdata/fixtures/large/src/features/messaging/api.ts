import { http } from '../../lib/http';
import type { Conversation, ConversationInput } from './types';

export const fetchConversations = () => http.get<Conversation[]>('/api/messaging');
export const fetchConversation = (id: string) => http.get<Conversation>('/api/messaging/' + id);
export const saveConversation = (id: string, input: ConversationInput) =>
  http.put<Conversation>('/api/messaging/' + id, input);
export const deleteConversation = (id: string) => http.delete('/api/messaging/' + id);
