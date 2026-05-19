import type { Role } from './enums';

export interface User {
  id: number;
  username: string;
  name?: string;
  surname?: string;
  role: Role;
}

export interface CreateUserDto {
  username: string;
  password: string;
  repeatPassword: string;
  name?: string;
  surname?: string;
  role: Role;
}

export interface UpdateUserDto {
  name?: string;
  surname?: string;
  password?: string;
  role?: Role;
}
