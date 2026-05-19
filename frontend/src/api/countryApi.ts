import axiosInstance from '../axios/axios';
import type { Country } from './types/country';

export const countryApi = {
  findAll: async (): Promise<Country[]> => {
    const response = await axiosInstance.get<Country[]>('/countries');
    return response.data;
  },

  findById: async (id: number): Promise<Country> => {
    const response = await axiosInstance.get<Country>(`/countries/${id}`);
    return response.data;
  },
};
