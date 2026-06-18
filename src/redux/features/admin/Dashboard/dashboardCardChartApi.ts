import { baseApi } from "@/redux/hooks/baseApi";
import {
  DashboardHomeResponse,
  DashboardCardsResponse,
} from "./dashboardCardChartType";

export const dashboardCardChartApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Fetch complete home dashboard data (charts + cards)
    getDashboardHome: builder.query<DashboardHomeResponse, void>({
      query: () => ({
        url: "/admindashboard/home",
        method: "GET",
      }),
      providesTags: ["Dashboard"],
    }),

    // Fetch dashboard cards only
    getDashboardCards: builder.query<DashboardCardsResponse, void>({
      query: () => ({
        url: "/admindashboard/cards",
        method: "GET",
      }),
      providesTags: ["Dashboard"],
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetDashboardHomeQuery,
  useGetDashboardCardsQuery,
} = dashboardCardChartApi;
