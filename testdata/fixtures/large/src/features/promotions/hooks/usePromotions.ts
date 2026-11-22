import { useCallback, useEffect, useState } from 'react';
import { fetchPromotions } from '../api';
import type { Promotion } from '../types';

export function usePromotions() {
  const [data, setData] = useState<Promotion[] | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | undefined>(undefined);

  const reload = useCallback(() => {
    setIsLoading(true);
    fetchPromotions()
      .then(setData)
      .catch(setError)
      .finally(() => setIsLoading(false));
  }, []);

  useEffect(reload, [reload]);

  return { data, isLoading, error, reload };
}
