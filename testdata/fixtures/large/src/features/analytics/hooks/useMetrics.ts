import { useCallback, useEffect, useState } from 'react';
import { fetchMetrics } from '../api';
import type { Metric } from '../types';

export function useMetrics() {
  const [data, setData] = useState<Metric[] | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | undefined>(undefined);

  const reload = useCallback(() => {
    setIsLoading(true);
    fetchMetrics()
      .then(setData)
      .catch(setError)
      .finally(() => setIsLoading(false));
  }, []);

  useEffect(reload, [reload]);

  return { data, isLoading, error, reload };
}
