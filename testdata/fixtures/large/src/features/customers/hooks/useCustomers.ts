import { useCallback, useEffect, useState } from 'react';
import { fetchCustomers } from '../api';
import type { Customer } from '../types';

export function useCustomers() {
  const [data, setData] = useState<Customer[] | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | undefined>(undefined);

  const reload = useCallback(() => {
    setIsLoading(true);
    fetchCustomers()
      .then(setData)
      .catch(setError)
      .finally(() => setIsLoading(false));
  }, []);

  useEffect(reload, [reload]);

  return { data, isLoading, error, reload };
}
