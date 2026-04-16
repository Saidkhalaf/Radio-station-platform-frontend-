import { useQuery } from "@tanstack/react-query";
import { fetchLatestSubscription } from "../services/billingService";

export function useSubscription(token: string, enabled = true) {
    return useQuery({
        queryKey: ["billing", "subscription", token],
        queryFn: () => fetchLatestSubscription(token),
        enabled,
        retry: false,
    });
}