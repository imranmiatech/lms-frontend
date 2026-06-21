import { baseApi } from "@/redux/hooks/baseApi";
import {
  GetSupportTicketsResponse,
  SupportTicketQueryParams,
  UpdateTicketStatusRequest,
  UpdateTicketStatusResponse,
  SendTicketReplyRequest,
  SendTicketReplyResponse,
} from "./supportContactType";

export const supportContactApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getSupportTickets: builder.query<GetSupportTicketsResponse, SupportTicketQueryParams>({
      query: (params) => {
        const cleanParams: Record<string, string | number> = {};
        if (params) {
          if (params.page !== undefined) cleanParams.page = params.page;
          if (params.limit !== undefined) cleanParams.limit = params.limit;
          if (params.search) cleanParams.search = params.search;
          if (params.status && params.status !== "all") cleanParams.status = params.status;
        }

        return {
          url: "/contact",
          method: "GET",
          params: cleanParams,
        };
      },
      providesTags: ["Contact"],
    }),

    updateTicketStatus: builder.mutation<UpdateTicketStatusResponse, UpdateTicketStatusRequest>({
      query: ({ ticketId, status }) => ({
        url: `/contact/${ticketId}/status`,
        method: "PATCH",
        body: { status },
      }),
      invalidatesTags: ["Contact"],
    }),

    sendTicketReply: builder.mutation<SendTicketReplyResponse, SendTicketReplyRequest>({
      query: ({ ticketId, subject, message, status }) => ({
        url: `/contact/${ticketId}/reply`,
        method: "POST",
        body: { subject, message, status },
      }),
      invalidatesTags: ["Contact"],
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetSupportTicketsQuery,
  useUpdateTicketStatusMutation,
  useSendTicketReplyMutation,
} = supportContactApi;
