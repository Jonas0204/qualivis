import { useCallback, useEffect, useState } from 'react';
import { fetchCategories } from '../api';
import type { Category } from '../types';

export function useCategories() {
  const [data, setData] = useState<Category[] | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | undefined>(undefined);

  const reload = useCallback(() => {
    setIsLoading(true);
    fetchCategories()
      .then(setData)
      .catch(setError)
      .finally(() => setIsLoading(false));
  }, []);

  useEffect(reload, [reload]);

  return { data, isLoading, error, reload };
}
