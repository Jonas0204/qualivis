import { useCallback, useEffect, useState } from 'react';
import { fetchOrders } from '../api';
import type { Order } from '../types';

export function useOrders() {
  const [data, setData] = useState<Order[] | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | undefined>(undefined);

  const reload = useCallback(() => {
    setIsLoading(true);
    fetchOrders()
      .then(setData)
      .catch(setError)
      .finally(() => setIsLoading(false));
  }, []);

  useEffect(reload, [reload]);

  return { data, isLoading, error, reload };
}
