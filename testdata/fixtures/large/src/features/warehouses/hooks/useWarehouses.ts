import { useCallback, useEffect, useState } from 'react';
import { fetchWarehouses } from '../api';
import type { Warehouse } from '../types';

export function useWarehouses() {
  const [data, setData] = useState<Warehouse[] | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | undefined>(undefined);

  const reload = useCallback(() => {
    setIsLoading(true);
    fetchWarehouses()
      .then(setData)
      .catch(setError)
      .finally(() => setIsLoading(false));
  }, []);

  useEffect(reload, [reload]);

  return { data, isLoading, error, reload };
}
