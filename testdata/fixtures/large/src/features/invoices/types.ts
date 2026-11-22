export type Invoice = {
  id: string;
  name: string;
  status: 'open' | 'done' | 'failed';
  ownerId?: string;
  updatedAt: string;
};

export type InvoiceInput = Partial<Omit<Invoice, 'id' | 'updatedAt'>>;
