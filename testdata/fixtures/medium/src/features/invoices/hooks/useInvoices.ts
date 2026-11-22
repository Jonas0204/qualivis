import { useCallback, useEffect, useState } from 'react';
import { fetchInvoices } from '../api';
import type { Invoice } from '../types';

export function useInvoices() {
  const [data, setData] = useState<Invoice[] | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | undefined>(undefined);

  const reload = useCallback(() => {
    setIsLoading(true);
    fetchInvoices()
      .then(setData)
      .catch(setError)
      .finally(() => setIsLoading(false));
  }, []);

  useEffect(reload, [reload]);

  return { data, isLoading, error, reload };
}
