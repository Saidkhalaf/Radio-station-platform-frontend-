export type SupporterStatus = "active" | "past_due" | "canceled" | "cancelled" | string;

export interface Subscription {
    id: number | string;
    supporter_status?: SupporterStatus | null;
    price?: number | null;
    period_start?: string | null;
    period_end?: string | null;
    stripe_subscription_id?: string | null;
    stripe_customer_id?: string | null;
    cancel_at_period_end?: boolean | null;
    createdAt?: string | null;
    updatedAt?: string | null;
    publishedAt?: string | null;
}

export interface Donation {
    id: number | string;
    amount?: number | null;
    processed_at?: string | null;
    donor_email?: string | null;
    donor_name?: string | null;
    stripe_payment_intent_id?: string | null;
    createdAt?: string | null;
    updatedAt?: string | null;
    publishedAt?: string | null;
}

export interface StrapiEntry<T> {
    id?: number | string;
    attributes?: T;
}

export interface StrapiCollectionResponse<T> {
    data?: Array<T | StrapiEntry<T>>;
}

export interface DonationCheckoutPayload {
    amount: number;
}

export interface DonationCheckoutResponse {
    sessionId: string;
    url: string;
}

export interface SubscriptionCheckoutResponse {
    sessionId: string;
    url: string;
}

export interface CustomerPortalResponse {
    success: boolean;
    url: string;
}

export interface CancelSubscriptionResponse {
    success: boolean;
    message: string;
    cancelAtPeriodEnd: boolean;
}