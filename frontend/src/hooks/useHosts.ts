import { useEffect, useState } from 'react';
import { hostApi } from '../api/hostApi';
import type { Host } from '../api/types/host';

export function useHosts() {
  const [hosts, setHosts] = useState<Host[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    hostApi
      .findAll()
      .then((data) => {
        if (active) setHosts(data);
      })
      .catch((err) => {
        if (active) setError(err?.message ?? 'Failed to load hosts');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return { hosts, loading, error };
}
