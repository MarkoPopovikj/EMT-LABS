import axiosInstance from '../axios/axios';
import type { User, CreateUserDto, UpdateUserDto } from './types/user';

export const userApi = {
  findAll: async (): Promise<User[]> => {
    const response = await axiosInstance.get<User[]>('/users');
    return response.data;
  },

  findById: async (id: number): Promise<User> => {
    const response = await axiosInstance.get<User>(`/users/${id}`);
    return response.data;
  },

  create: async (dto: CreateUserDto): Promise<User> => {
    const response = await axiosInstance.post<User>('/users', dto);
    return response.data;
  },

  update: async (id: number, dto: UpdateUserDto): Promise<User> => {
    const response = await axiosInstance.put<User>(`/users/${id}`, dto);
    return response.data;
  },

  remove: async (id: number): Promise<void> => {
    await axiosInstance.delete(`/users/${id}`);
  },
};
