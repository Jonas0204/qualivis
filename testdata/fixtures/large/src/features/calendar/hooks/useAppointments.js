import { useCallback, useEffect, useState } from 'react';
import { fetchAppointments } from '../api';

export function useAppointments() {
  const [data, setData] = useState(undefined);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(undefined);

  const reload = useCallback(() => {
    setIsLoading(true);
    fetchAppointments()
      .then(setData)
      .catch(setError)
      .finally(() => setIsLoading(false));
  }, []);

  useEffect(reload, [reload]);

  return { data, isLoading, error, reload };
}
