import { baseApi } from "@/redux/hooks/baseApi";

export interface LiveClassMessageQuery {
  cursor?: string;
  limit?: number;
}

export interface LiveClassMessage {
  id: string;
  content: string;
  messageType: "TEXT" | "RESOURCE";
  sender: {
    id: string;
    fullName: string;
    email: string;
    role: string;
    profile?: {
      avatarUrl?: string;
    };
  };
  resourceName?: string;
  resourceUrl?: string;
  resourceMimeType?: string;
  resourceSize?: string;
  createdAt: string;
}

export interface LiveClassMessagesResponse {
  success: boolean;
  data: {
    messages: LiveClassMessage[];
    nextCursor?: string;
  };
}

export const liveClassMessageApi = baseApi.injectEndpoints({
  overrideExisting: false,
  endpoints: (builder) => ({
    getGroupMessages: builder.query<
      LiveClassMessagesResponse,
      { courseId: string; index: number; params?: LiveClassMessageQuery }
    >({
      query: ({ courseId, index, params }) => ({
        url: `/live-class-messages/group/${courseId}/lessons/${index}/messages`,
        method: "GET",
        params,
      }),
    }),
    getPrivateMessages: builder.query<
      LiveClassMessagesResponse,
      { paymentId: string; params?: LiveClassMessageQuery }
    >({
      query: ({ paymentId, params }) => ({
        url: `/live-class-messages/private/${paymentId}/messages`,
        method: "GET",
        params,
      }),
    }),
    shareGroupResource: builder.mutation<
      any,
      { courseId: string; index: number; data: FormData }
    >({
      query: ({ courseId, index, data }) => ({
        url: `/live-class-messages/group/${courseId}/lessons/${index}/resources`,
        method: "POST",
        body: data,
      }),
    }),
    sharePrivateResource: builder.mutation<
      any,
      { paymentId: string; data: FormData }
    >({
      query: ({ paymentId, data }) => ({
        url: `/live-class-messages/private/${paymentId}/resources`,
        method: "POST",
        body: data,
      }),
    }),
  }),
});

export const {
  useGetGroupMessagesQuery,
  useGetPrivateMessagesQuery,
  useShareGroupResourceMutation,
  useSharePrivateResourceMutation,
} = liveClassMessageApi;
