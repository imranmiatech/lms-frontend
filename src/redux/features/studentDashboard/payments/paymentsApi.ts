import { baseApi } from "@/redux/hooks/baseApi";
import {
  GetTransactionsParams,
  PaymentStatsResponse,
  TransactionsResponse,
} from "./paymentsTypes";

export const studentPaymentsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getStudentPayments: builder.query<TransactionsResponse, GetTransactionsParams>({
      query: (params) => {
        const queryParams = new URLSearchParams();
        if (params.page !== undefined) queryParams.append("page", params.page.toString());
        if (params.limit !== undefined) queryParams.append("limit", params.limit.toString());
        if (params.status && params.status !== "ALL") queryParams.append("status", params.status);
        if (params.type && params.type !== "ALL") queryParams.append("type", params.type);

        const queryString = queryParams.toString();
        return {
          url: `/payment/student/dashboard/transactions${queryString ? `?${queryString}` : ""}`,
          method: "GET",
        };
      },
      providesTags: ["Payment"],
    }),

    getStudentPaymentStats: builder.query<PaymentStatsResponse, void>({
      query: () => ({
        url: "/payment/student/dashboard/meta",
        method: "GET",
      }),
      providesTags: ["Payment"],
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetStudentPaymentsQuery,
  useLazyGetStudentPaymentsQuery,
  useGetStudentPaymentStatsQuery,
} = studentPaymentsApi;
