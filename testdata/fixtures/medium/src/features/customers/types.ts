export type Customer = {
  id: string;
  name: string;
  status: 'open' | 'done' | 'failed';
  ownerId?: string;
  updatedAt: string;
};

export type CustomerInput = Partial<Omit<Customer, 'id' | 'updatedAt'>>;
