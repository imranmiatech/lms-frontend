import { baseApi } from "@/redux/hooks/baseApi";
import type {
    GetPrivateLessonsResponse,
    GetPrivateLessonsParams,
} from "./lessonTypes";

export const lessonApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        // GET /payment/tutor/private-lessons
        getPrivateLessons: builder.query<
            GetPrivateLessonsResponse,
            GetPrivateLessonsParams
        >({
            query: ({ page = 1, limit = 10, status = "all", search } = {}) => {
                const params = new URLSearchParams({
                    page: String(page),
                    limit: String(limit),
                    status,
                });
                if (search && search.trim()) {
                    params.append("search", search.trim());
                }
                return `/payment/tutor/private-lessons?${params.toString()}`;
            },
            providesTags: (result) =>
                result?.data
                    ? [
                        ...result.data.map(({ id }) => ({
                            type: "Course" as const,
                            id,
                        })),
                        { type: "Course" as const, id: "PRIVATE_LESSON_LIST" },
                    ]
                    : [{ type: "Course" as const, id: "PRIVATE_LESSON_LIST" }],
        }),
    }),
    overrideExisting: false,
});

export const { useGetPrivateLessonsQuery } = lessonApi;