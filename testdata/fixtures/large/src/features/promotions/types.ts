export type Promotion = {
  id: string;
  name: string;
  status: 'open' | 'done' | 'failed';
  ownerId?: string;
  updatedAt: string;
};

export type PromotionInput = Partial<Omit<Promotion, 'id' | 'updatedAt'>>;
