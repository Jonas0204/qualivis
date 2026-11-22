export type Metric = {
  id: string;
  name: string;
  status: 'open' | 'done' | 'failed';
  ownerId?: string;
  updatedAt: string;
};

export type MetricInput = Partial<Omit<Metric, 'id' | 'updatedAt'>>;
