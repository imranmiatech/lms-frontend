export type User = {
  id: string;
  name: string;
  fullName?: string;
  email: string;
  role: "admin" | "client" | "distributor" | "accountant" | "student" | "tutor" | "tutor";
  businessName?: string;
  address_Pickup_Location?: string;
  phone?: string;
};

export type LoginResponse = {
  // Matches backend login response: tokens at top-level and user returned as `user`
  success: boolean;
  message: string;
  accessToken?: string;
  refreshToken?: string;
  user?: User;
};

export type RegisterResponse = {
  success: boolean;
  message: string;
  data: User;
};

export type TAuth = {
  user: User | null;
  token: string | null;
};

export type RegisterRequest = {
  // frontend may provide `name` or `fullName`; role is optional (converted to backend enum by api layer)
  name?: string;
  fullName?: string;
  role?: string;
  businessName?: string;
  address_Pickup_Location?: string;
  phone?: string;
  email: string;
  password: string;
};

export type LoginRequest = {
  email: string;
  password: string;
};
