import { useMutation } from "@tanstack/react-query";
import { startDonationCheckout } from "../services/billingService";

export function useDonationCheckout(token: string) {
    return useMutation({
        mutationFn: (amount: number) => startDonationCheckout(token, { amount }),
        onSuccess: (response) => {
            window.location.assign(response.url)
        },
    });
}