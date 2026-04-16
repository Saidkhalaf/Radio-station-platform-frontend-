import { useMutation } from "@tanstack/react-query";
import { startSubscriptionCheckout } from "../services/billingService";

export function useSubscriptionCheckout(token: string) {
    return useMutation({
        mutationFn: () => startSubscriptionCheckout(token),
        onSuccess: (response) => {
            window.location.assign(response.url);
        },
    });
}