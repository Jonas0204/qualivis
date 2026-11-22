import { useCallback, useEffect, useState } from 'react';
import { fetchRoles } from '../api';
import type { Role } from '../types';

export function useRoles() {
  const [data, setData] = useState<Role[] | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | undefined>(undefined);

  const reload = useCallback(() => {
    setIsLoading(true);
    fetchRoles()
      .then(setData)
      .catch(setError)
      .finally(() => setIsLoading(false));
  }, []);

  useEffect(reload, [reload]);

  return { data, isLoading, error, reload };
}
