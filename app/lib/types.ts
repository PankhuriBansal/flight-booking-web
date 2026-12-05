export type Flight = {
  id: number;
  origin: string;
  destination: string;
  departure_time: string;
  price: number;
  seats_available: number;
};

export type PaginationMeta = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

export type Paginated<T> = {
  data: T[];
  meta: PaginationMeta;
};

export type AuthUser = {
  id: number;
  name: string;
  email: string;
  is_admin: boolean;
};

export type AuthResponse = {
  token: string;
  user: { id: number; name: string; email: string; created_at: string };
};

export type FieldError = {
  field: string;
  message: string;
};

// Login/signup form ka result (Server Action se form tak)
export type FormState = |{
  error?: string;
      fieldErrors?: Record<string, string>;
      values?: { name?: string; email?: string };

}| undefined