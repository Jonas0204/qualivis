import { useCallback, useEffect, useState } from 'react';
import { fetchReturnRequests } from '../api';
import type { ReturnRequest } from '../types';

export function useReturnRequests() {
  const [data, setData] = useState<ReturnRequest[] | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | undefined>(undefined);

  const reload = useCallback(() => {
    setIsLoading(true);
    fetchReturnRequests()
      .then(setData)
      .catch(setError)
      .finally(() => setIsLoading(false));
  }, []);

  useEffect(reload, [reload]);

  return { data, isLoading, error, reload };
}
