import { http } from '../../lib/http';
import type { Notification, NotificationInput } from './types';

export const fetchNotifications = () => http.get<Notification[]>('/api/notifications');
export const fetchNotification = (id: string) => http.get<Notification>('/api/notifications/' + id);
export const saveNotification = (id: string, input: NotificationInput) =>
  http.put<Notification>('/api/notifications/' + id, input);
export const deleteNotification = (id: string) => http.delete('/api/notifications/' + id);
