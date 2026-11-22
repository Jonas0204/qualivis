export type Role = {
  id: string;
  name: string;
  status: 'open' | 'done' | 'failed';
  ownerId?: string;
  updatedAt: string;
};

export type RoleInput = Partial<Omit<Role, 'id' | 'updatedAt'>>;
