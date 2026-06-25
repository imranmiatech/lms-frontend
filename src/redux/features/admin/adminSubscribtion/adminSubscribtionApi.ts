import { baseApi } from "@/redux/hooks/baseApi";
import type {
  NewsletterSubscriptionResponse,
  SubscribeNewsletterRequest,
  SubscribeNewsletterResponse,
} from "./adminSubscribtionType";

export const adminSubscribtionApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getSubscriptions: builder.query<NewsletterSubscriptionResponse, void>({
      query: () => "/newsletter",
      providesTags: ["Subscriptions"],
    }),
    subscribeNewsletter: builder.mutation<SubscribeNewsletterResponse, SubscribeNewsletterRequest>({
      query: (body) => ({
        url: "/newsletter/subscribe",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Subscriptions"],
    }),
  }),
});

export const {
  useGetSubscriptionsQuery,
  useSubscribeNewsletterMutation,
} = adminSubscribtionApi;
