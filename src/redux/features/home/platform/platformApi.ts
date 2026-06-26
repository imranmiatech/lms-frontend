import { baseApi } from "../../../hooks/baseApi";

export interface PlatformMetaItem {
  key: string;
  label: string;
  value: number;
  displayValue: string;
}

export interface PlatformMetaResponse {
  success: boolean;
  data: {
    items: PlatformMetaItem[];
    [key: string]: any;
  };
}

export const platformApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getPlatformMeta: builder.query<PlatformMetaResponse, void>({
      queryFn: async () => {
        try {
          const response = await fetch("https://api.braens.eu/platform/meta");
          if (!response.ok) {
            return { error: { status: response.status, data: "Network response was not ok" } };
          }
          const data = await response.json();
          return { data };
        } catch (error: any) {
          return { error: { status: "FETCH_ERROR", error: error.message } };
        }
      },
    }),
  }),
});

export const { useGetPlatformMetaQuery } = platformApi;
