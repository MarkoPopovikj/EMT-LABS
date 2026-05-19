import { useCallback, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { TOKEN_STORAGE_KEY } from '../axios/axios';
import { authApi } from '../api/authApi';
import { AuthContext } from '../contexts/authContext';
import type { AuthUser } from '../api/types/auth';
import type { LoginDto, RegisterDto } from '../api/types/auth';
import type { Role } from '../api/types/enums';

function decodeUserFromToken(token: string): AuthUser | null {
  try {
    const payload = token.split('.')[1];
    if (!payload) return null;
    const normalized = payload.replace(/-/g, '+').replace(/_/g, '/');
    const json = atob(normalized);
    const decoded = JSON.parse(json) as { sub?: string; role?: Role };
    if (!decoded.sub) return null;
    return { username: decoded.sub, role: decoded.role };
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem(TOKEN_STORAGE_KEY));
  const [user, setUser] = useState<AuthUser | null>(() => {
    const stored = localStorage.getItem(TOKEN_STORAGE_KEY);
    return stored ? decodeUserFromToken(stored) : null;
  });

  useEffect(() => {
    if (token) {
      localStorage.setItem(TOKEN_STORAGE_KEY, token);
      setUser(decodeUserFromToken(token));
    } else {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
      setUser(null);
    }
  }, [token]);

  const login = useCallback(async (dto: LoginDto) => {
    const response = await authApi.login(dto);
    setToken(response.token);
  }, []);

  const register = useCallback(async (dto: RegisterDto) => {
    const response = await authApi.register(dto);
    setToken(response.token);
  }, []);

  const logout = useCallback(() => {
    setToken(null);
  }, []);

  const value = useMemo(
    () => ({ token, user, login, register, logout, isAuthenticated: !!token }),
    [token, user, login, register, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
