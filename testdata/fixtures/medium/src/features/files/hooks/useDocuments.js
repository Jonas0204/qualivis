import { useCallback, useEffect, useState } from 'react';
import { fetchDocuments } from '../api';

export function useDocuments() {
  const [data, setData] = useState(undefined);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(undefined);

  const reload = useCallback(() => {
    setIsLoading(true);
    fetchDocuments()
      .then(setData)
      .catch(setError)
      .finally(() => setIsLoading(false));
  }, []);

  useEffect(reload, [reload]);

  return { data, isLoading, error, reload };
}
