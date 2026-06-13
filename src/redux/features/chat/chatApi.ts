import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import Cookies from "js-cookie";
import {
  ApiResponse,
  Conversation,
  MessagesPaginationResult,
  Message,
} from "../../../types/chat.types";

export const chatApi = createApi({
  reducerPath: "chatApi",
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_API_ENDPOINT || "",
    prepareHeaders: (headers) => {
      // Use same token source as baseApi.ts (Cookies)
      const token = Cookies.get("token");
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }
      headers.set("Content-Type", "application/json");
      return headers;
    },
  }),
  tagTypes: ["Conversation", "Message"],
  endpoints: (builder) => ({
    // 1. Get All Conversations
    getConversations: builder.query<Conversation[], void>({
      query: () => "/chat/conversations",
      transformResponse: (response: ApiResponse<Conversation[]>) => response.data,
      providesTags: ["Conversation"],
    }),

    // 2. Get Single Conversation Details
    getConversationDetails: builder.query<Conversation, string>({
      query: (conversationId) => `/chat/conversations/${conversationId}`,
      transformResponse: (response: ApiResponse<Conversation>) => response.data,
      providesTags: (_result, _error, id) => [{ type: "Conversation", id }],
    }),

    // 3. Create or Retrieve 1-on-1 Conversation
    createConversation: builder.mutation<Conversation, string>({
      query: (participantId) => ({
        url: "/chat/conversations",
        method: "POST",
        body: { participantId },
      }),
      transformResponse: (response: ApiResponse<Conversation>) => response.data,
      invalidatesTags: ["Conversation"],
    }),

    // 4. Get Paginated Messages
    getMessages: builder.query<
      MessagesPaginationResult,
      { conversationId: string; limit?: number; cursor?: string }
    >({
      query: ({ conversationId, limit = 30, cursor }) => {
        let url = `/chat/conversations/${conversationId}/messages?limit=${limit}`;
        if (cursor) url += `&cursor=${cursor}`;
        return url;
      },
      transformResponse: (response: ApiResponse<MessagesPaginationResult>) =>
        response.data,
      providesTags: (_result, _error, { conversationId }) => [
        { type: "Message", id: `LIST-${conversationId}` },
      ],
    }),

    // 5. Send Message (REST Fallback)
    sendMessage: builder.mutation<
      Message,
      { conversationId: string; content: string; messageType?: string }
    >({
      query: ({ conversationId, content, messageType = "TEXT" }) => ({
        url: `/chat/conversations/${conversationId}/messages`,
        method: "POST",
        body: { content, messageType, fileUrl: null },
      }),
      transformResponse: (response: ApiResponse<Message>) => response.data,
      invalidatesTags: (_result, _error, { conversationId }) => [
        { type: "Message", id: `LIST-${conversationId}` },
        "Conversation",
      ],
    }),

    // 6. Mark Conversation as Read
    markAsRead: builder.mutation<void, string>({
      query: (conversationId) => ({
        url: `/chat/conversations/${conversationId}/read`,
        method: "PATCH",
      }),
      invalidatesTags: ["Conversation"],
    }),

    // 7. Edit Message
    editMessage: builder.mutation<Message, { messageId: string; content: string }>(
      {
        query: ({ messageId, content }) => ({
          url: `/chat/messages/${messageId}`,
          method: "PATCH",
          body: { content },
        }),
        transformResponse: (response: ApiResponse<Message>) => response.data,
        invalidatesTags: ["Message"],
      }
    ),

    // 8. Delete Message
    deleteMessage: builder.mutation<void, string>({
      query: (messageId) => ({
        url: `/chat/messages/${messageId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Message"],
    }),
  }),
});

export const {
  useGetConversationsQuery,
  useGetConversationDetailsQuery,
  useCreateConversationMutation,
  useGetMessagesQuery,
  useSendMessageMutation,
  useMarkAsReadMutation,
  useEditMessageMutation,
  useDeleteMessageMutation,
} = chatApi;
