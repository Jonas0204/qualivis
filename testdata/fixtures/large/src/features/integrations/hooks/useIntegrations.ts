import { useCallback, useEffect, useState } from 'react';
import { fetchIntegrations } from '../api';
import type { Integration } from '../types';

export function useIntegrations() {
  const [data, setData] = useState<Integration[] | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | undefined>(undefined);

  const reload = useCallback(() => {
    setIsLoading(true);
    fetchIntegrations()
      .then(setData)
      .catch(setError)
      .finally(() => setIsLoading(false));
  }, []);

  useEffect(reload, [reload]);

  return { data, isLoading, error, reload };
}
