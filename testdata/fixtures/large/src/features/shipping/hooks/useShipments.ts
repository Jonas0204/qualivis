import { useCallback, useEffect, useState } from 'react';
import { fetchShipments } from '../api';
import type { Shipment } from '../types';

export function useShipments() {
  const [data, setData] = useState<Shipment[] | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | undefined>(undefined);

  const reload = useCallback(() => {
    setIsLoading(true);
    fetchShipments()
      .then(setData)
      .catch(setError)
      .finally(() => setIsLoading(false));
  }, []);

  useEffect(reload, [reload]);

  return { data, isLoading, error, reload };
}
