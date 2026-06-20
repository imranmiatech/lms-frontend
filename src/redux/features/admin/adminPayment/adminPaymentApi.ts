import { baseApi } from "@/redux/hooks/baseApi";
import {
  PaymentOverviewResponse,
  PaymentQueryParams,
} from "./adminPaymentType";

export const adminPaymentApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getPaymentOverview: builder.query<PaymentOverviewResponse, PaymentQueryParams>({
      query: (params) => {
        const cleanParams: Record<string, string | number> = {};
        if (params) {
          if (params.page !== undefined) cleanParams.page = params.page;
          if (params.limit !== undefined) cleanParams.limit = params.limit;
          if (params.search) cleanParams.search = params.search;
          if (params.type && params.type !== "all") cleanParams.type = params.type;
          if (params.status && params.status !== "all") cleanParams.status = params.status;
        }

        return {
          url: "/admindashboard/payment-overview",
          method: "GET",
          params: cleanParams,
        };
      },
      providesTags: ["Dashboard"],
    }),
  }),
  overrideExisting: false,
});

export const { useGetPaymentOverviewQuery } = adminPaymentApi;
