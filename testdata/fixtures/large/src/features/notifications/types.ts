export type Notification = {
  id: string;
  name: string;
  status: 'open' | 'done' | 'failed';
  ownerId?: string;
  updatedAt: string;
};

export type NotificationInput = Partial<Omit<Notification, 'id' | 'updatedAt'>>;
