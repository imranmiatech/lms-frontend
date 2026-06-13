import { baseApi } from "@/redux/hooks/baseApi";

import {
  TutorCalendarParams,
  TutorCalendarResponse,
} from "./calanderType";

export const calanderApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getTutorCalendar: builder.query<
      TutorCalendarResponse,
      TutorCalendarParams
    >({
      query: ({ month, year, timezone }) => ({
        url: "calendar/tutor",

        method: "GET",

        params: {
          month,
          year,
          timezone,
        },
      }),

      providesTags: ["Calendar"],

      keepUnusedDataFor: 0,
    }),
  }),
});

export const { useGetTutorCalendarQuery } = calanderApi;

// // src/redux/features/home/calander/calanderApi.ts
// import { baseApi } from "@/redux/hooks/baseApi";
// import { TutorCalendarParams, TutorCalendarResponse } from "./calanderType";

// export const calanderApi = baseApi.injectEndpoints({
//   endpoints: (builder) => ({
//     getTutorCalendar: builder.query<TutorCalendarResponse, TutorCalendarParams>({
//       query: ({ month, year, timezone }) => ({
//         url: "calendar/tutor",
//         method: "GET",
//         params: { month, year, timezone },
//       }),
//       providesTags: ["Calendar"],
//     }),
//   }),
// });

// export const { useGetTutorCalendarQuery } = calanderApi;
