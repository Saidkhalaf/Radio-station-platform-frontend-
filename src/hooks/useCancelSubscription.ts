// src/hooks/useCancelSubscription.ts

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { requestSubscriptionCancellation } from "../services/billingService";

interface UseCancelSubscriptionOptions {
    onSuccess?: () => Promise<void> | void;
}

export function useCancelSubscription(
    token: string,
    options?: UseCancelSubscriptionOptions
) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: () => requestSubscriptionCancellation(token),
        onSuccess: async () => {
            await Promise.all([
                queryClient.invalidateQueries({ queryKey: ["billing", "subscription", token] }),
                queryClient.invalidateQueries({ queryKey: ["billing", "donations", token] }),
                options?.onSuccess?.(),
            ]);
        },
    });
}