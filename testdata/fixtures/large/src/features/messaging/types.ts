export type Conversation = {
  id: string;
  name: string;
  status: 'open' | 'done' | 'failed';
  ownerId?: string;
  updatedAt: string;
};

export type ConversationInput = Partial<Omit<Conversation, 'id' | 'updatedAt'>>;
