import type { AccommodationCategory, AccommodationState } from './enums';

export interface Accommodation {
  id: number;
  name: string;
  accommodationCategory: AccommodationCategory;
  accommodationState: AccommodationState;
  hostId: number;
  numRooms: number;
}

export interface CreateAccommodationDto {
  name: string;
  accommodationCategory: AccommodationCategory;
  accommodationState: AccommodationState;
  hostId: number;
  numRooms: number;
}

export interface AccommodationFilters {
  accommodationCategory?: AccommodationCategory;
  hostId?: number;
  hostCountryId?: number;
  numRooms?: number;
  hasAvailableRooms?: boolean;
}
