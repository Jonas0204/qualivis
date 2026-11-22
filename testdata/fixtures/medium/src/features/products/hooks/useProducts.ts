import { useCallback, useEffect, useState } from 'react';
import { fetchProducts } from '../api';
import type { Product } from '../types';

export function useProducts() {
  const [data, setData] = useState<Product[] | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | undefined>(undefined);

  const reload = useCallback(() => {
    setIsLoading(true);
    fetchProducts()
      .then(setData)
      .catch(setError)
      .finally(() => setIsLoading(false));
  }, []);

  useEffect(reload, [reload]);

  return { data, isLoading, error, reload };
}
