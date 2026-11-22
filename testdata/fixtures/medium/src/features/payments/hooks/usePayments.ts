import { useCallback, useEffect, useState } from 'react';
import { fetchPayments } from '../api';
import type { Payment } from '../types';

export function usePayments() {
  const [data, setData] = useState<Payment[] | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | undefined>(undefined);

  const reload = useCallback(() => {
    setIsLoading(true);
    fetchPayments()
      .then(setData)
      .catch(setError)
      .finally(() => setIsLoading(false));
  }, []);

  useEffect(reload, [reload]);

  return { data, isLoading, error, reload };
}
