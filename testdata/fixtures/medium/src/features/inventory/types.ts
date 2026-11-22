export type StockItem = {
  id: string;
  name: string;
  status: 'open' | 'done' | 'failed';
  ownerId?: string;
  updatedAt: string;
};

export type StockItemInput = Partial<Omit<StockItem, 'id' | 'updatedAt'>>;
