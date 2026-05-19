import { useEffect, useState } from 'react';
import { userApi } from '../api/userApi';
import type { User } from '../api/types/user';

export function useUser(id: number | undefined) {
  const [user, setUser] = useState<User | null>(null);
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
    userApi
      .findById(id)
      .then((data) => { if (active) setUser(data); })
      .catch((err) => {
        if (active) setError(err?.response?.data?.message ?? err?.message ?? 'Failed to load user');
      })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [id]);

  return { user, loading, error };
}
