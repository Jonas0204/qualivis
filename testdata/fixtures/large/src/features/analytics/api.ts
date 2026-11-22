import { http } from '../../lib/http';
import type { Metric, MetricInput } from './types';

export const fetchMetrics = () => http.get<Metric[]>('/api/analytics');
export const fetchMetric = (id: string) => http.get<Metric>('/api/analytics/' + id);
export const saveMetric = (id: string, input: MetricInput) =>
  http.put<Metric>('/api/analytics/' + id, input);
export const deleteMetric = (id: string) => http.delete('/api/analytics/' + id);
