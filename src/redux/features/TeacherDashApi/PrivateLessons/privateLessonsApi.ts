import { baseApi } from "@/redux/hooks/baseApi";
import type { PrivateLessonsResponse } from "./privateLessonsTypes";

export const privateLessonsApi = baseApi.injectEndpoints({
    overrideExisting: false,
    endpoints: (builder) => ({
        getTutorPrivateLessons: builder.query<
            PrivateLessonsResponse,
            { page?: number; limit?: number; search?: string; status?: string }
        >({
            query: (params) => ({
                url: "/payment/tutor/private-lessons",
                method: "GET",
                params: {
                    ...(params?.page && { page: params.page }),
                    ...(params?.limit && { limit: params.limit }),
                    ...(params?.search && { search: params.search }),
                    ...(params?.status && params.status !== "All Status" && { status: params.status }),
                },
            }),
            providesTags: ["Course"],
        }),
    }),
});

export const { useGetTutorPrivateLessonsQuery } = privateLessonsApi;
