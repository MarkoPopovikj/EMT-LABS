import axiosInstance from '../axios/axios';
import type { Host, CreateHostDto } from './types/host';

export const hostApi = {
  findAll: async (): Promise<Host[]> => {
    const response = await axiosInstance.get<Host[]>('/hosts');
    return response.data;
  },

  findById: async (id: number): Promise<Host> => {
    const response = await axiosInstance.get<Host>(`/hosts/${id}`);
    return response.data;
  },

  create: async (dto: CreateHostDto): Promise<Host> => {
    const response = await axiosInstance.post<Host>('/hosts', dto);
    return response.data;
  },

  update: async (id: number, dto: CreateHostDto): Promise<Host> => {
    const response = await axiosInstance.put<Host>(`/hosts/${id}`, dto);
    return response.data;
  },

  remove: async (id: number): Promise<void> => {
    await axiosInstance.delete(`/hosts/${id}`);
  },
};
