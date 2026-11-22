export type Permission = 'read' | 'write' | 'admin';

const order: Permission[] = ['read', 'write', 'admin'];

export const allows = (granted: Permission, required: Permission) =>
  order.indexOf(granted) >= order.indexOf(required);
