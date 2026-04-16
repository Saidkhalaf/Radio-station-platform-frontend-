import { useQuery } from "@tanstack/react-query";
import { fetchDonations } from "../services/billingService";


export function useDonations(token: string) {
    return useQuery({
        queryKey: ["billing", "donations", token],
        queryFn: () => fetchDonations(token),
    });
}