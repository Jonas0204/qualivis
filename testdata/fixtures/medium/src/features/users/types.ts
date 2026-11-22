export type Member = {
  id: string;
  name: string;
  status: 'open' | 'done' | 'failed';
  ownerId?: string;
  updatedAt: string;
};

export type MemberInput = Partial<Omit<Member, 'id' | 'updatedAt'>>;
