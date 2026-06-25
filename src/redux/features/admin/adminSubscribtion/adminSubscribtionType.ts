export interface NewsletterSubscription {
  id: string;
  email: string;
  createdAt: string;
}

export type NewsletterSubscriptionResponse = NewsletterSubscription[];

export interface SubscribeNewsletterRequest {
  email: string;
}

export type SubscribeNewsletterResponse = NewsletterSubscription;
