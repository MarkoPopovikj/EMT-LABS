export const AccommodationCategory = {
  ROOM: 'ROOM',
  FLAT: 'FLAT',
  HOTEL: 'HOTEL',
  MOTEL: 'MOTEL',
  HOSTEL: 'HOSTEL',
} as const;
export type AccommodationCategory =
  (typeof AccommodationCategory)[keyof typeof AccommodationCategory];

export const AccommodationState = {
  AVAILABLE: 'AVAILABLE',
  RENTED: 'RENTED',
} as const;
export type AccommodationState =
  (typeof AccommodationState)[keyof typeof AccommodationState];
