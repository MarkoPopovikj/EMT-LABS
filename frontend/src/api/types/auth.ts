export interface LoginDto {
  username: string;
  password: string;
}

export interface RegisterDto {
  username: string;
  password: string;
  repeatPassword: string;
  name?: string;
  surname?: string;
}

export interface LoginResponseDto {
  token: string;
}

export interface AuthUser {
  username: string;
  role?: import('./enums').Role;
}
