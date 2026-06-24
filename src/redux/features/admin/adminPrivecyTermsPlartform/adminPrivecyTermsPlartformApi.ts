import { baseApi } from "@/redux/hooks/baseApi";
import type {
  PlatformSettings,
  PlatformSettingsResponse,
  LegalContent,
  LegalContentResponse,
  PrivacyPolicyResponse,
  TermsConditionsResponse,
} from "./adminPrivecyTermsPlartformType";

export const adminPrivecyTermsPlartformApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getPlatformSettings: builder.query<PlatformSettingsResponse, void>({
      query: () => "/settings/platform-settings",
      providesTags: ["Settings"],
    }),
    createPlatformSettings: builder.mutation<PlatformSettingsResponse, PlatformSettings>({
      query: (body) => ({
        url: "/settings/platform-settings",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Settings"],
    }),
    updatePlatformSettings: builder.mutation<PlatformSettingsResponse, Partial<PlatformSettings>>({
      query: (body) => ({
        url: "/settings/platform-settings",
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["Settings"],
    }),
    getLegalContent: builder.query<LegalContentResponse, void>({
      query: () => "/settings/legal-content",
      providesTags: ["Settings"],
    }),
    createLegalContent: builder.mutation<LegalContentResponse, LegalContent>({
      query: (body) => ({
        url: "/settings/legal-content",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Settings"],
    }),
    updateLegalContent: builder.mutation<LegalContentResponse, Partial<LegalContent>>({
      query: (body) => ({
        url: "/settings/legal-content",
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["Settings"],
    }),
    getPrivacyPolicy: builder.query<PrivacyPolicyResponse, void>({
      query: () => "/settings/legal-content/privacy-policy",
      providesTags: ["Settings"],
    }),
    getTermsConditions: builder.query<TermsConditionsResponse, void>({
      query: () => "/settings/legal-content/terms-and-conditions",
      providesTags: ["Settings"],
    }),
  }),
});

export const {
  useGetPlatformSettingsQuery,
  useCreatePlatformSettingsMutation,
  useUpdatePlatformSettingsMutation,
  useGetLegalContentQuery,
  useCreateLegalContentMutation,
  useUpdateLegalContentMutation,
  useGetPrivacyPolicyQuery,
  useGetTermsConditionsQuery,
} = adminPrivecyTermsPlartformApi;
