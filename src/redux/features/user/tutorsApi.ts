// import { baseApi } from "@/redux/hooks/baseApi";

// type Tutor = any;

// type TutorsResponse = {
//   success: boolean;
//   meta: {
//     page: number;
//     limit: number;
//     total: number;
//     totalPages: number;
//   };
//   data: Tutor[];
// };

// export const tutorsApi = baseApi.injectEndpoints({
//   endpoints: (build) => ({
//     getTutors: build.query<{ data: Tutor[]; meta: TutorsResponse['meta'] }, { page?: number; limit?: number }>({
//       query: ({ page = 1, limit = 6 } = {}) => `users/tutors?page=${page}&limit=${limit}`,
//       transformResponse: (response: TutorsResponse) => ({ data: response.data, meta: response.meta }),
//       providesTags: (result) =>
//         result
//           ? [
//               ...result.data.map((t) => ({ type: "User" as const, id: (t as any).id })),
//               { type: "User", id: "LIST" },
//             ]
//           : [{ type: "User", id: "LIST" }],
//     }),
//   }),
//   overrideExisting: false,
// });

// export const { useGetTutorsQuery } = tutorsApi;
