import axiosInstance from '../axios/axios';
import type { Host } from './types/host';

export const hostApi = {
  findAll: async (): Promise<Host[]> => {
    const response = await axiosInstance.get<Host[]>('/hosts');
    return response.data;
  },

  findById: async (id: number): Promise<Host> => {
    const response = await axiosInstance.get<Host>(`/hosts/${id}`);
    return response.data;
  },
};
