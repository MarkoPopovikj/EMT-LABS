import axiosInstance from '../axios/axios';
import type { LoginDto, LoginResponseDto, RegisterDto } from './types/auth';

export const authApi = {
  login: async (dto: LoginDto): Promise<LoginResponseDto> => {
    const response = await axiosInstance.post<LoginResponseDto>('/auth/login', dto);
    return response.data;
  },

  register: async (dto: RegisterDto): Promise<LoginResponseDto> => {
    const response = await axiosInstance.post<LoginResponseDto>('/auth/register', dto);
    return response.data;
  },
};
