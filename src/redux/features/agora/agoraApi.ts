import { baseApi } from "@/redux/hooks/baseApi";

export interface AgoraConfigResponse {
  success?: boolean;
  data?: {
    appId?: string;
  };
  appId?: string;
}

export interface AgoraRtcTokenRequest {
  channelName: string;
  uid: number;
  role: "publisher" | "subscriber";
  expireSeconds?: number;
}

export interface AgoraRtcTokenResponse {
  success?: boolean;
  data?: {
    token?: string;
    uid?: number;
    channelName?: string;
  };
  token?: string;
  uid?: number;
  channelName?: string;
}

export const getAgoraAppId = (response?: AgoraConfigResponse) =>
  response?.data?.appId || response?.appId || "";

export const getAgoraRtcToken = (response?: AgoraRtcTokenResponse) =>
  response?.data?.token || response?.token || "";

export const agoraApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAgoraConfig: builder.query<AgoraConfigResponse, void>({
      query: () => "/agora/config",
    }),
    createAgoraRtcToken: builder.mutation<
      AgoraRtcTokenResponse,
      AgoraRtcTokenRequest
    >({
      query: (body) => ({
        url: "/agora/rtc-token",
        method: "POST",
        body,
      }),
    }),
  }),
});

export const { useGetAgoraConfigQuery, useCreateAgoraRtcTokenMutation } =
  agoraApi;
