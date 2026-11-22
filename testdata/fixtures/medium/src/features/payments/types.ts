export type Payment = {
  id: string;
  name: string;
  status: 'open' | 'done' | 'failed';
  ownerId?: string;
  updatedAt: string;
};

export type PaymentInput = Partial<Omit<Payment, 'id' | 'updatedAt'>>;
