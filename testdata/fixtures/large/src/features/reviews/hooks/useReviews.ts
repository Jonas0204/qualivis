import { useCallback, useEffect, useState } from 'react';
import { fetchReviews } from '../api';
import type { Review } from '../types';

export function useReviews() {
  const [data, setData] = useState<Review[] | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | undefined>(undefined);

  const reload = useCallback(() => {
    setIsLoading(true);
    fetchReviews()
      .then(setData)
      .catch(setError)
      .finally(() => setIsLoading(false));
  }, []);

  useEffect(reload, [reload]);

  return { data, isLoading, error, reload };
}
