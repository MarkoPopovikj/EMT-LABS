import { createContext } from 'react';
import type { AuthUser } from '../api/types/auth';
import type { LoginDto, RegisterDto } from '../api/types/auth';

export interface AuthContextValue {
  token: string | null;
  user: AuthUser | null;
  login: (dto: LoginDto) => Promise<void>;
  register: (dto: RegisterDto) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined);
