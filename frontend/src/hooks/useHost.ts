import { useEffect, useState } from 'react';
import { hostApi } from '../api/hostApi';
import type { Host } from '../api/types/host';

export function useHost(id: number | undefined) {
  const [host, setHost] = useState<Host | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (id === undefined || Number.isNaN(id)) {
      setLoading(false);
      setError('Invalid id');
      return;
    }
    let active = true;
    setLoading(true);
    setError(null);
    hostApi
      .findById(id)
      .then((data) => {
        if (active) setHost(data);
      })
      .catch((err) => {
        if (active) setError(err?.response?.data?.message ?? err?.message ?? 'Failed to load host');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id]);

  return { host, loading, error };
}
