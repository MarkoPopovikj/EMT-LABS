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
  GOOD: 'GOOD',
  BAD: 'BAD',
} as const;
export type AccommodationState =
  (typeof AccommodationState)[keyof typeof AccommodationState];

export const Role = {
  USER: 'ROLE_USER',
  ADMINISTRATOR: 'ROLE_ADMINISTRATOR',
} as const;
export type Role = (typeof Role)[keyof typeof Role];
