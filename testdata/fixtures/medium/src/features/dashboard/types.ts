export type Widget = {
  id: string;
  name: string;
  status: 'open' | 'done' | 'failed';
  ownerId?: string;
  updatedAt: string;
};

export type WidgetInput = Partial<Omit<Widget, 'id' | 'updatedAt'>>;
