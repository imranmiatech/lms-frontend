import { baseApi } from "@/redux/hooks/baseApi";
import {
  PayoutManagementResponse,
  PayoutQueryParams,
} from "./adminPayoutType";

export const adminPayoutApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getPayouts: builder.query<PayoutManagementResponse, PayoutQueryParams>({
      query: (params) => {
        // Clean parameters to omit undefined/null/empty values
        const cleanParams: Record<string, string | number> = {};
        if (params) {
          if (params.page !== undefined) cleanParams.page = params.page;
          if (params.limit !== undefined) cleanParams.limit = params.limit;
          if (params.search) cleanParams.search = params.search;
          if (params.status && params.status !== "all") cleanParams.status = params.status;
        }

        return {
          url: "/admindashboard/payout-management",
          method: "GET",
          params: cleanParams,
        };
      },
      providesTags: ["Dashboard"],
    }),
  }),
  overrideExisting: false,
});

export const { useGetPayoutsQuery } = adminPayoutApi;
