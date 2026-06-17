import { baseApi } from "@/redux/hooks/baseApi";
import type {
    TutorDashboardMetaResponse,
    TutorDashboardTransactionsResponse,
    GetTutorTransactionsParams,
} from "./earningsTypes";

export const earningsApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        // GET /payment/tutor/dashboard/meta
        getTutorDashboardMeta: builder.query<TutorDashboardMetaResponse, void>({
            query: () => `/payment/tutor/dashboard/meta`,
            providesTags: [{ type: "Course" as const, id: "TUTOR_EARNING_META" }],
        }),

        // GET /payment/tutor/dashboard/transactions?page=1&limit=10
        getTutorDashboardTransactions: builder.query<TutorDashboardTransactionsResponse, GetTutorTransactionsParams | void>({
            query: (params) => {
                const page = params?.page ?? 1;
                const limit = params?.limit ?? 10;
                const query = new URLSearchParams({
                    page: String(page),
                    limit: String(limit),
                });
                return `/payment/tutor/dashboard/transactions?${query.toString()}`;
            },
            providesTags: [
                { type: "Course" as const, id: "TUTOR_EARNING_TRANSACTIONS" },
            ],
        }),
    }),
    overrideExisting: false,
});

export const {
    useGetTutorDashboardMetaQuery,
    useGetTutorDashboardTransactionsQuery,
} = earningsApi;