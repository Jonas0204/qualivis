export type Warehouse = {
  id: string;
  name: string;
  status: 'open' | 'done' | 'failed';
  ownerId?: string;
  updatedAt: string;
};

export type WarehouseInput = Partial<Omit<Warehouse, 'id' | 'updatedAt'>>;
