import { useCallback, useEffect, useState } from 'react';
import { userApi } from '../api/userApi';
import type { User, CreateUserDto, UpdateUserDto } from '../api/types/user';

export function useUsers() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await userApi.findAll();
      setUsers(data);
    } catch (err: unknown) {
      const e = err as { message?: string };
      setError(e?.message ?? 'Failed to load users');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    userApi
      .findAll()
      .then((data) => { if (active) setUsers(data); })
      .catch((err: unknown) => {
        const e = err as { message?: string };
        if (active) setError(e?.message ?? 'Failed to load users');
      })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const create = async (dto: CreateUserDto) => {
    await userApi.create(dto);
    await fetch();
  };

  const update = async (id: number, dto: UpdateUserDto) => {
    await userApi.update(id, dto);
    await fetch();
  };

  const remove = async (id: number) => {
    await userApi.remove(id);
    await fetch();
  };

  return { users, loading, error, refetch: fetch, create, update, remove };
}
