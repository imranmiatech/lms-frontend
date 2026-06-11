// src/redux/features/contact/contactApi.ts

import { baseApi } from "@/redux/hooks/baseApi";
import {
  ContactFormData,
  ContactResponse,
  GetAllContactsResponse,
  GetAllContactsParams,
} from "@/redux/features/home/contact/contact.types";

export const contactApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Submit contact form
    submitContact: builder.mutation<ContactResponse, ContactFormData>({
      query: (data) => ({
        url: "/contact",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Contact"],
    }),

    // Get all contacts (admin only)
    getAllContacts: builder.query<GetAllContactsResponse, GetAllContactsParams>(
      {
        query: (params = {}) => ({
          url: "/contact",
          method: "GET",
          params: {
            page: params.page || 1,
            limit: params.limit || 20,
          },
        }),
        providesTags: (result) =>
          result
            ? [
                ...result.data.map(({ id }) => ({
                  type: "Contact" as const,
                  id,
                })),
                { type: "Contact", id: "LIST" },
              ]
            : [{ type: "Contact", id: "LIST" }],
      },
    ),

    // Get single contact by ID (admin only)
    getContactById: builder.query<ContactResponse, string>({
      query: (id) => ({
        url: `/contact/${id}`,
        method: "GET",
      }),
      providesTags: (_result, _error, id) => [{ type: "Contact", id }],
    }),
  }),
  overrideExisting: false,
});

// Export hooks for use in components
export const {
  useSubmitContactMutation,
  useGetAllContactsQuery,
  useGetContactByIdQuery,
} = contactApi;
