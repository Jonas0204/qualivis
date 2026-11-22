import { http } from '../../lib/http';
import type { Subscription, SubscriptionInput } from './types';

export const fetchSubscriptions = () => http.get<Subscription[]>('/api/subscriptions');
export const fetchSubscription = (id: string) => http.get<Subscription>('/api/subscriptions/' + id);
export const saveSubscription = (id: string, input: SubscriptionInput) =>
  http.put<Subscription>('/api/subscriptions/' + id, input);
export const deleteSubscription = (id: string) => http.delete('/api/subscriptions/' + id);
