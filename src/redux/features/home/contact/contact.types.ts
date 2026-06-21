// src/redux/types/contact.types.ts

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export interface ContactResponse {
  success: boolean;
  message: string;
  data: ContactItem;
}

export interface ContactItem {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: string;
  createdAt: string;
}

export interface GetAllContactsResponse {
  data: ContactItem[];
  meta: {
    page: number;
    limit: number;
    total: number;
  };
}

export interface GetAllContactsParams {
  page?: number;
  limit?: number;
}
