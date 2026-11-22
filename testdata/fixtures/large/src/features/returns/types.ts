export type ReturnRequest = {
  id: string;
  name: string;
  status: 'open' | 'done' | 'failed';
  ownerId?: string;
  updatedAt: string;
};

export type ReturnRequestInput = Partial<Omit<ReturnRequest, 'id' | 'updatedAt'>>;
