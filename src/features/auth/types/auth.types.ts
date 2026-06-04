export type LoginCredentials = {
  email: string;
  password: string;
}

export type LoginResponse = {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

export type RegisterAddress = {
  street: string;
  number: string;
  complement: string;
  neighborhood: string;
  city: string;
  state: string;
  zip_code: string;
}

export type RegisterProfile = {
  name: string;
  phone_number: string;
  birth_date: string;
  weight: number;
  height: number;
}

export type RegisterPayload = {
  email: string;
  password: string;
  profile: RegisterProfile;
  address: RegisterAddress;
}

export type RegisterResponse = {
  message: string;
  user: {
    id: string;
    email: string;
  };
};