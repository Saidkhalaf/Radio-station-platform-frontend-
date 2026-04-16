import axios, { AxiosError } from "axios";
import type {
    CancelSubscriptionResponse,
    CustomerPortalResponse,
    Donation,
    DonationCheckoutPayload,
    DonationCheckoutResponse,
    StrapiCollectionResponse,
    Subscription,
    SubscriptionCheckoutResponse,
} from "../models/billing";

const API_URL = import.meta.env.VITE_STRAPI_URL?.replace(/\/$/, "") || "http://localhost:1337";

const DONATIONS_QUERY =
    "/api/donations?sort[0]=processed_at:desc&sort[1]=createdAt:desc";

const SUBSCRIPTIONS_QUERY =
    "/api/subscriptions?sort[0]=updatedAt:desc&sort[1]=createdAt:desc";

function createBillingClient(token: string) {
    return axios.create({
        baseURL: API_URL,
        headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
        },
    });
}

function extractErrorMessage(error: unknown): string {
    if (axios.isAxiosError(error)) {
        const axiosError = error as AxiosError<{
            error?: { message?: string };
            message?: string;
            details?: string;
        }>;

        return (
            axiosError.response?.data?.error?.message ||
            axiosError.response?.data?.message ||
            axiosError.response?.data?.details ||
            axiosError.message ||
            "Something went wrong. Please try again."
        );
    }

    if (error instanceof Error) {
        return error.message;
    }

    return "Something went wrong. Please try again.";
}

function normalizeStrapiCollection<T extends { id?: number | string }>(
    payload: StrapiCollectionResponse<T> | T[]
): T[] {
    if (Array.isArray(payload)) {
        return payload;
    }

    const items = payload?.data ?? [];

    return items.map((item, index) => {
        if (
            item &&
            typeof item === "object" &&
            "attributes" in item &&
            item.attributes &&
            typeof item.attributes === "object"
        ) {
            return {
                id: item.id ?? index,
                ...item.attributes,
            } as T;
        }

        return item as T;
    });
}

export async function fetchDonations(token: string): Promise<Donation[]> {
    try {
        const client = createBillingClient(token);
        const { data } = await client.get<StrapiCollectionResponse<Donation> | Donation[]>(
            DONATIONS_QUERY
        );

        return normalizeStrapiCollection<Donation>(data);
    } catch (error) {
        throw new Error(extractErrorMessage(error));
    }
}

export async function fetchLatestSubscription(token: string): Promise<Subscription | null> {
    try {
        const client = createBillingClient(token);
        const { data } = await client.get<StrapiCollectionResponse<Subscription> | Subscription[]>(
            SUBSCRIPTIONS_QUERY
        );

        const subscriptions = normalizeStrapiCollection<Subscription>(data);
        return subscriptions[0] ?? null;
    } catch (error) {
        throw new Error(extractErrorMessage(error));
    }
}

export async function startDonationCheckout(
    token: string,
    payload: DonationCheckoutPayload
): Promise<DonationCheckoutResponse> {
    try {
        const client = createBillingClient(token);
        const { data } = await client.post<DonationCheckoutResponse>(
            "/api/billing/donation/checkout-session",
            payload
        );

        return data;
    } catch (error) {
        throw new Error(extractErrorMessage(error));
    }
}

export async function startSubscriptionCheckout(
    token: string
): Promise<SubscriptionCheckoutResponse> {
    try {
        const client = createBillingClient(token);
        const { data } = await client.post<SubscriptionCheckoutResponse>(
            "/api/billing/subscription/checkout-session"
        );

        return data;
    } catch (error) {
        throw new Error(extractErrorMessage(error));
    }
}

export async function openCustomerPortal(token: string): Promise<CustomerPortalResponse> {
    try {
        const client = createBillingClient(token);
        const { data } = await client.post<CustomerPortalResponse>(
            "/api/billing/customer-portal"
        );

        return data;
    } catch (error) {
        throw new Error(extractErrorMessage(error));
    }
}

export async function requestSubscriptionCancellation(
    token: string
): Promise<CancelSubscriptionResponse> {
    try {
        const client = createBillingClient(token);
        const { data } = await client.post<CancelSubscriptionResponse>(
            "/api/billing/subscription/cancel"
        );

        return data;
    } catch (error) {
        throw new Error(extractErrorMessage(error));
    }
}