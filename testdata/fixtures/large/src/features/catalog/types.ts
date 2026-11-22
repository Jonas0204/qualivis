export type Category = {
  id: string;
  name: string;
  status: 'open' | 'done' | 'failed';
  ownerId?: string;
  updatedAt: string;
};

export type CategoryInput = Partial<Omit<Category, 'id' | 'updatedAt'>>;
