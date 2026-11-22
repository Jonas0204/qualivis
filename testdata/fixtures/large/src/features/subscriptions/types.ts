export type Subscription = {
  id: string;
  name: string;
  status: 'open' | 'done' | 'failed';
  ownerId?: string;
  updatedAt: string;
};

export type SubscriptionInput = Partial<Omit<Subscription, 'id' | 'updatedAt'>>;
