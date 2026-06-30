// src/redux/features/home/teacher/tutorsApi.ts
import { baseApi } from "@/redux/hooks/baseApi";
import {
  GetTutorsQueryParams,
  TeacherDetailsResponse,
  TutorsApiResponse,
  CreateCheckoutSessionRequest,
  CreateCheckoutSessionResponse,
} from "./teacher.types";

export const tutorsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getTutors: builder.query<TutorsApiResponse, GetTutorsQueryParams>({
      query: (params) => {
        const queryParams = new URLSearchParams();
        queryParams.append("page", (params.page || 1).toString());
        if (params.limit) queryParams.append("limit", params.limit.toString());
        if (params.subject) queryParams.append("subject", params.subject);
        if (params.minPrice)
          queryParams.append("minPrice", params.minPrice.toString());
        if (params.maxPrice)
          queryParams.append("maxPrice", params.maxPrice.toString());
        if (params.search) queryParams.append("search", params.search);

        return {
          url: `/users/tutors?${queryParams.toString()}`,
          method: "GET",
        };
      },
      providesTags: ["Tutors"],
    }),

    // getTutorById: builder.query<TeacherDetailsResponse, string>({
    //   query: (id) => ({
    //     url: `/users/${id}`,
    //     method: "GET",
    //   }),
    //   providesTags: (_result, _error, id) => [{ type: "Tutors", id }],
    // }),
    getTutorById: builder.query<TeacherDetailsResponse, string>({
      query: (id) => ({
        url: `/profile/tutor/${id}`,
        method: "GET",
      }),
      providesTags: (_result, _error, id) => [{ type: "Tutors", id }],
    }),

    getTutorByDate: builder.query<
      TeacherDetailsResponse,
      { id: string; date: string }
    >({
      query: ({ id, date }) => ({
        url: `/profile/tutor/${id}?date=${date}`,
        method: "GET",
      }),
      providesTags: (_result, _error, { id }) => [{ type: "Tutors", id }],
    }),

    createCheckoutSession: builder.mutation<
      CreateCheckoutSessionResponse,
      CreateCheckoutSessionRequest
    >({
      query: (body) => ({
        url: "/payment/private-booking/create-checkout-session",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Tutors"],
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetTutorsQuery,
  useGetTutorByIdQuery,
  useGetTutorByDateQuery,
  useCreateCheckoutSessionMutation,
} = tutorsApi;

// import { baseApi } from "@/redux/hooks/baseApi";
// import {
//   GetTutorsQueryParams,
//   TeacherDetailsResponse,
//   TutorsApiResponse,
//   CreateCheckoutSessionRequest,
//   CreateCheckoutSessionResponse,
// } from "./teacher.types";

// export const tutorsApi = baseApi.injectEndpoints({
//   endpoints: (builder) => ({
//     getTutors: builder.query<TutorsApiResponse, GetTutorsQueryParams>({
//       query: (params) => {
//         const queryParams = new URLSearchParams();
//         queryParams.append("page", (params.page || 1).toString());
//         if (params.limit) queryParams.append("limit", params.limit.toString());
//         if (params.subject) queryParams.append("subject", params.subject);
//         if (params.minPrice)
//           queryParams.append("minPrice", params.minPrice.toString());
//         if (params.maxPrice)
//           queryParams.append("maxPrice", params.maxPrice.toString());
//         if (params.search) queryParams.append("search", params.search);

//         return {
//           url: `/users/tutors?${queryParams.toString()}`,
//           method: "GET",
//         };
//       },
//       providesTags: ["Tutors"],
//     }),

//     getTutorById: builder.query<TeacherDetailsResponse, string>({
//       query: (id) => ({
//         url: `/users/${id}`,
//         method: "GET",
//       }),
//       providesTags: (_result, _error, id) => [{ type: "Tutors", id }],
//     }),

//     createCheckoutSession: builder.mutation<
//       CreateCheckoutSessionResponse,
//       CreateCheckoutSessionRequest
//     >({
//       query: (body) => ({
//         url: "/payment/create-checkout-session",
//         method: "POST",
//         body,
//       }),
//     }),
//   }),
//   overrideExisting: false,
// });

// export const {
//   useGetTutorsQuery,
//   useGetTutorByIdQuery,
//   useCreateCheckoutSessionMutation,
// } = tutorsApi;
