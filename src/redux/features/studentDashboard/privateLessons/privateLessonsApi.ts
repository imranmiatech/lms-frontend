import { baseApi } from "@/redux/hooks/baseApi";
import {
  GetStudentPrivateLessonsParams,
  GetStudentPrivateLessonsResponse,
} from "./privateLessonsTypes";

export const studentPrivateLessonsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getStudentPrivateLessons: builder.query<
      GetStudentPrivateLessonsResponse,
      GetStudentPrivateLessonsParams
    >({
      query: (params) => ({
        url: "/payment/student/private-lessons",
        method: "GET",
        params,
      }),
      providesTags: ["StudentPrivateLessons"],
    }),
  }),
});

export const { useGetStudentPrivateLessonsQuery } = studentPrivateLessonsApi;
