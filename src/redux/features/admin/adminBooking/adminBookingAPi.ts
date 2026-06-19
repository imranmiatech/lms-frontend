import { baseApi } from "@/redux/hooks/baseApi";
import {
  BookingManagementResponse,
  BookingQueryParams,
} from "./adminBookingType";

export const adminBookingApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getBookings: builder.query<BookingManagementResponse, BookingQueryParams>({
      query: (params) => {
        // Strip undefined/null/empty values from query parameters
        const cleanParams: Record<string, string | number> = {};
        if (params) {
          if (params.page !== undefined) cleanParams.page = params.page;
          if (params.limit !== undefined) cleanParams.limit = params.limit;
          if (params.search) cleanParams.search = params.search;
          if (params.type && params.type !== "all") cleanParams.type = params.type;
          if (params.status && params.status !== "all") cleanParams.status = params.status;
        }

        return {
          url: "/admindashboard/booking-management",
          method: "GET",
          params: cleanParams,
        };
      },
      providesTags: ["Dashboard"],
    }),
  }),
  overrideExisting: false,
});

export const { useGetBookingsQuery } = adminBookingApi;
