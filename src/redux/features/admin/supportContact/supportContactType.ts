export type TicketStatus = "OPEN" | "PENDING" | "RESOLVED";

export interface SupportTicketUser {
  name: string;
  email: string;
  phone: string;
}

export interface SupportTicket {
  ticketId: string;
  ticketCode: string;
  user: SupportTicketUser;
  subject: string;
  amount: number | null;
  amountLabel: string | null;
  message: string;
  createdAt: string;
  createdDateLabel: string;
  createdTimeLabel: string;
  status: TicketStatus;
  statusLabel: string;
}

export interface SupportTicketFilters {
  search: string | null;
  status: string;
}

export interface SupportTicketMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  from: number;
  to: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
  showingLabel: string;
}

export interface GetSupportTicketsResponse {
  success: boolean;
  data: {
    title: string;
    subtitle: string;
    tickets: SupportTicket[];
    filters: SupportTicketFilters;
    meta: SupportTicketMeta;
  };
}

export interface UpdateTicketStatusRequest {
  ticketId: string;
  status: TicketStatus;
}

export interface UpdateTicketStatusResponse {
  success: boolean;
  message: string;
  data: {
    ticketId: string;
    ticketCode: string;
    user: SupportTicketUser;
    subject: string;
    message: string;
    status: TicketStatus;
    statusLabel: string;
    createdAt: string;
    createdDateLabel: string;
    createdTimeLabel: string;
  };
}

export interface SendTicketReplyRequest {
  ticketId: string;
  subject: string;
  message: string;
  status: TicketStatus;
}

export interface SendTicketReplyResponse {
  success: boolean;
  message: string;
  data: {
    ticketId: string;
    ticketCode: string;
    to: string;
    emailSubject: string;
    emailMessage: string;
    status: TicketStatus;
    statusLabel: string;
  };
}

export interface SupportTicketQueryParams {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
}
