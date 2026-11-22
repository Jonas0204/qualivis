export type Order = {
  id: string;
  name: string;
  status: 'open' | 'done' | 'failed';
  ownerId?: string;
  updatedAt: string;
};

export type OrderInput = Partial<Omit<Order, 'id' | 'updatedAt'>>;
