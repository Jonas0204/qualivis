export type Integration = {
  id: string;
  name: string;
  status: 'open' | 'done' | 'failed';
  ownerId?: string;
  updatedAt: string;
};

export type IntegrationInput = Partial<Omit<Integration, 'id' | 'updatedAt'>>;
