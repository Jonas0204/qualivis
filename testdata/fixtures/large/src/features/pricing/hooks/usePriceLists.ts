import { useCallback, useEffect, useState } from 'react';
import { fetchPriceLists } from '../api';
import type { PriceList } from '../types';

export function usePriceLists() {
  const [data, setData] = useState<PriceList[] | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | undefined>(undefined);

  const reload = useCallback(() => {
    setIsLoading(true);
    fetchPriceLists()
      .then(setData)
      .catch(setError)
      .finally(() => setIsLoading(false));
  }, []);

  useEffect(reload, [reload]);

  return { data, isLoading, error, reload };
}
