import { useCallback, useEffect, useState } from 'react';
import { fetchWidgets } from '../api';
import type { Widget } from '../types';

export function useWidgets() {
  const [data, setData] = useState<Widget[] | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | undefined>(undefined);

  const reload = useCallback(() => {
    setIsLoading(true);
    fetchWidgets()
      .then(setData)
      .catch(setError)
      .finally(() => setIsLoading(false));
  }, []);

  useEffect(reload, [reload]);

  return { data, isLoading, error, reload };
}
