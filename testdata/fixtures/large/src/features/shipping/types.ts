export type Shipment = {
  id: string;
  name: string;
  status: 'open' | 'done' | 'failed';
  ownerId?: string;
  updatedAt: string;
};

export type ShipmentInput = Partial<Omit<Shipment, 'id' | 'updatedAt'>>;
