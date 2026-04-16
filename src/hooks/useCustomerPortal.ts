import { useMutation } from "@tanstack/react-query";
import { openCustomerPortal } from "../services/billingService";

export function useCustomerPortal(token: string) {
    return useMutation({
        mutationFn: () => openCustomerPortal(token),
        onSuccess: (response) => {
            window.location.assign(response.url)
        },
    });
}