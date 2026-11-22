export type Ticket = {
  id: string;
  name: string;
  status: 'open' | 'done' | 'failed';
  ownerId?: string;
  updatedAt: string;
};

export type TicketInput = Partial<Omit<Ticket, 'id' | 'updatedAt'>>;
