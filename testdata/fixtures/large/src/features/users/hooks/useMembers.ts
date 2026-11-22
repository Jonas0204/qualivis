import { useCallback, useEffect, useState } from 'react';
import { fetchMembers } from '../api';
import type { Member } from '../types';

export function useMembers() {
  const [data, setData] = useState<Member[] | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | undefined>(undefined);

  const reload = useCallback(() => {
    setIsLoading(true);
    fetchMembers()
      .then(setData)
      .catch(setError)
      .finally(() => setIsLoading(false));
  }, []);

  useEffect(reload, [reload]);

  return { data, isLoading, error, reload };
}
