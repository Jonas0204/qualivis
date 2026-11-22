import { useCallback, useEffect, useState } from 'react';
import { fetchSubscriptions } from '../api';
import type { Subscription } from '../types';

export function useSubscriptions() {
  const [data, setData] = useState<Subscription[] | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | undefined>(undefined);

  const reload = useCallback(() => {
    setIsLoading(true);
    fetchSubscriptions()
      .then(setData)
      .catch(setError)
      .finally(() => setIsLoading(false));
  }, []);

  useEffect(reload, [reload]);

  return { data, isLoading, error, reload };
}
