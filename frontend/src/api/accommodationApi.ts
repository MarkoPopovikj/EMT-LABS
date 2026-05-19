import axiosInstance from '../axios/axios';
import type { Accommodation, AccommodationFilters, CreateAccommodationDto } from './types/accommodation';
import type { SpringPage } from './types/page';

export const accommodationApi = {
  findAll: async (
    page: number,
    size: number,
    filters: AccommodationFilters = {}
  ): Promise<SpringPage<Accommodation>> => {
    const params: Record<string, string | number | boolean> = { page, size };
    if (filters.accommodationCategory) params.accommodationCategory = filters.accommodationCategory;
    if (filters.hostId !== undefined) params.hostId = filters.hostId;
    if (filters.hostCountryId !== undefined) params.hostCountryId = filters.hostCountryId;
    if (filters.numRooms !== undefined) params.numRooms = filters.numRooms;
    if (filters.hasAvailableRooms !== undefined) params.hasAvailableRooms = filters.hasAvailableRooms;
    const response = await axiosInstance.get<SpringPage<Accommodation>>('/accommodations', { params });
    return response.data;
  },

  findById: async (id: number): Promise<Accommodation> => {
    const response = await axiosInstance.get<Accommodation>(`/accommodations/${id}`);
    return response.data;
  },

  create: async (dto: CreateAccommodationDto): Promise<Accommodation> => {
    const response = await axiosInstance.post<Accommodation>('/accommodations', dto);
    return response.data;
  },

  update: async (id: number, dto: CreateAccommodationDto): Promise<Accommodation> => {
    const response = await axiosInstance.put<Accommodation>(`/accommodations/${id}`, dto);
    return response.data;
  },

  remove: async (id: number): Promise<void> => {
    await axiosInstance.delete(`/accommodations/${id}`);
  },
};
