export type PriceList = {
  id: string;
  name: string;
  status: 'open' | 'done' | 'failed';
  ownerId?: string;
  updatedAt: string;
};

export type PriceListInput = Partial<Omit<PriceList, 'id' | 'updatedAt'>>;
