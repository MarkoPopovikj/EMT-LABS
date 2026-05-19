export interface Host {
  id: number;
  name: string;
  surname: string;
  countryId: number;
}

export interface CreateHostDto {
  name: string;
  surname: string;
  countryId: number;
}
