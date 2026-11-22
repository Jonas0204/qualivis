export type Team = {
  id: string;
  name: string;
  status: 'open' | 'done' | 'failed';
  ownerId?: string;
  updatedAt: string;
};

export type TeamInput = Partial<Omit<Team, 'id' | 'updatedAt'>>;
