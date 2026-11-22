export type Review = {
  id: string;
  name: string;
  status: 'open' | 'done' | 'failed';
  ownerId?: string;
  updatedAt: string;
};

export type ReviewInput = Partial<Omit<Review, 'id' | 'updatedAt'>>;
