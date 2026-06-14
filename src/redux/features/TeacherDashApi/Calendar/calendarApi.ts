import { baseApi } from "@/redux/hooks/baseApi";
import type {
    TutorCalendarResponse,
    TutorCalendarQueryParams,
    UpdateAvailabilityRequest,
    UpdateAvailabilityResponse,
} from "./calendarTypes";

export const calendarApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        // ── GET /calendar/tutor ──────────────────────────────────────────────────
        getTutorCalendar: builder.query<TutorCalendarResponse, TutorCalendarQueryParams>({
            query: ({ month, year, timezone }) => ({
                url: "/calendar/tutor",
                method: "GET",
                params: { month, year, timezone },
            }),
            providesTags: ["Calendar"],
        }),

        // ── PATCH /calendar/availability ─────────────────────────────────────────
        updateAvailability: builder.mutation<UpdateAvailabilityResponse, UpdateAvailabilityRequest>({
            query: (body) => ({
                url: "/calendar/availability",
                method: "PATCH",
                body,
            }),
            invalidatesTags: ["Calendar"],
        }),
    }),
});

export const {
    useGetTutorCalendarQuery,
    useUpdateAvailabilityMutation,
} = calendarApi;