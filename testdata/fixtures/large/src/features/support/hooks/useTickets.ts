import { useCallback, useEffect, useState } from 'react';
import { fetchTickets } from '../api';
import type { Ticket } from '../types';

export function useTickets() {
  const [data, setData] = useState<Ticket[] | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | undefined>(undefined);

  const reload = useCallback(() => {
    setIsLoading(true);
    fetchTickets()
      .then(setData)
      .catch(setError)
      .finally(() => setIsLoading(false));
  }, []);

  useEffect(reload, [reload]);

  return { data, isLoading, error, reload };
}
