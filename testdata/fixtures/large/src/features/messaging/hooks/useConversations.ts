import { useCallback, useEffect, useState } from 'react';
import { fetchConversations } from '../api';
import type { Conversation } from '../types';

export function useConversations() {
  const [data, setData] = useState<Conversation[] | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | undefined>(undefined);

  const reload = useCallback(() => {
    setIsLoading(true);
    fetchConversations()
      .then(setData)
      .catch(setError)
      .finally(() => setIsLoading(false));
  }, []);

  useEffect(reload, [reload]);

  return { data, isLoading, error, reload };
}
