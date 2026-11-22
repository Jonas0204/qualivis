import { useCallback, useEffect, useState } from 'react';
import { fetchStockItems } from '../api';
import type { StockItem } from '../types';

export function useStockItems() {
  const [data, setData] = useState<StockItem[] | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | undefined>(undefined);

  const reload = useCallback(() => {
    setIsLoading(true);
    fetchStockItems()
      .then(setData)
      .catch(setError)
      .finally(() => setIsLoading(false));
  }, []);

  useEffect(reload, [reload]);

  return { data, isLoading, error, reload };
}
