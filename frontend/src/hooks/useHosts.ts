import { useCallback, useEffect, useState } from 'react';
import { hostApi } from '../api/hostApi';
import type { Host, CreateHostDto } from '../api/types/host';

export function useHosts() {
  const [hosts, setHosts] = useState<Host[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await hostApi.findAll();
      setHosts(data);
    } catch (err: unknown) {
      const e = err as { message?: string };
      setError(e?.message ?? 'Failed to load hosts');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    hostApi
      .findAll()
      .then((data) => { if (active) setHosts(data); })
      .catch((err: unknown) => {
        const e = err as { message?: string };
        if (active) setError(e?.message ?? 'Failed to load hosts');
      })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const create = async (dto: CreateHostDto) => {
    await hostApi.create(dto);
    await fetch();
  };

  const update = async (id: number, dto: CreateHostDto) => {
    await hostApi.update(id, dto);
    await fetch();
  };

  const remove = async (id: number) => {
    await hostApi.remove(id);
    await fetch();
  };

  return { hosts, loading, error, refetch: fetch, create, update, remove };
}
