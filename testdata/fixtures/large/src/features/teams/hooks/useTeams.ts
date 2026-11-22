import { useCallback, useEffect, useState } from 'react';
import { fetchTeams } from '../api';
import type { Team } from '../types';

export function useTeams() {
  const [data, setData] = useState<Team[] | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | undefined>(undefined);

  const reload = useCallback(() => {
    setIsLoading(true);
    fetchTeams()
      .then(setData)
      .catch(setError)
      .finally(() => setIsLoading(false));
  }, []);

  useEffect(reload, [reload]);

  return { data, isLoading, error, reload };
}
