import { useCallback, useEffect, useState } from 'react';
import { fetchSettings } from '../api';
import type { Setting } from '../types';

export function useSettings() {
  const [data, setData] = useState<Setting[] | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | undefined>(undefined);

  const reload = useCallback(() => {
    setIsLoading(true);
    fetchSettings()
      .then(setData)
      .catch(setError)
      .finally(() => setIsLoading(false));
  }, []);

  useEffect(reload, [reload]);

  return { data, isLoading, error, reload };
}
