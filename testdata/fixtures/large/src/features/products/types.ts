export type Product = {
  id: string;
  name: string;
  status: 'open' | 'done' | 'failed';
  ownerId?: string;
  updatedAt: string;
};

export type ProductInput = Partial<Omit<Product, 'id' | 'updatedAt'>>;
