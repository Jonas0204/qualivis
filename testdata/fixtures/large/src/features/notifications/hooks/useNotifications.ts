import { useCallback, useEffect, useState } from 'react';
import { fetchNotifications } from '../api';
import type { Notification } from '../types';

export function useNotifications() {
  const [data, setData] = useState<Notification[] | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | undefined>(undefined);

  const reload = useCallback(() => {
    setIsLoading(true);
    fetchNotifications()
      .then(setData)
      .catch(setError)
      .finally(() => setIsLoading(false));
  }, []);

  useEffect(reload, [reload]);

  return { data, isLoading, error, reload };
}
