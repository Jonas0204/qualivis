export type Setting = {
  id: string;
  name: string;
  status: 'open' | 'done' | 'failed';
  ownerId?: string;
  updatedAt: string;
};

export type SettingInput = Partial<Omit<Setting, 'id' | 'updatedAt'>>;
