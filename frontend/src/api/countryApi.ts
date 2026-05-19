import axiosInstance from '../axios/axios';
import type { Country, CreateCountryDto } from './types/country';

export const countryApi = {
  findAll: async (): Promise<Country[]> => {
    const response = await axiosInstance.get<Country[]>('/countries');
    return response.data;
  },

  findById: async (id: number): Promise<Country> => {
    const response = await axiosInstance.get<Country>(`/countries/${id}`);
    return response.data;
  },

  create: async (dto: CreateCountryDto): Promise<Country> => {
    const response = await axiosInstance.post<Country>('/countries', dto);
    return response.data;
  },

  update: async (id: number, dto: CreateCountryDto): Promise<Country> => {
    const response = await axiosInstance.put<Country>(`/countries/${id}`, dto);
    return response.data;
  },

  remove: async (id: number): Promise<void> => {
    await axiosInstance.delete(`/countries/${id}`);
  },
};
