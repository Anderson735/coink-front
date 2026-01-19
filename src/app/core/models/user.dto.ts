export interface CreateUserDto {
  name: string;
  phone: string;
  countryId: number;
  departmentId: number;
  municipalityId: number;
  addressText: string;
}

export interface UpdateUserDto extends CreateUserDto {
  id: number;
}
