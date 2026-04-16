import type { Donation, Subscription } from "../../../models/billing";
import type { DonationHistoryItem } from "../components/DonationHistorySection";

type SupportUiStateParams = {
    roleLabel: string;
    isSupporter: boolean;
    hasFreeSubscription: boolean;
    donationList: Donation[];
    currentSubscription: Subscription | null;
    donationsLoading: boolean;
    subscriptionLoading: boolean;
    donationPending: boolean;
    subscriptionPending: boolean;
    portalPending: boolean;
    cancelPending: boolean;
};

type SubscriptionStatus = "ACTIVE" | "PAST_DUE" | "CANCELED" | string;

function formatCurrency(value?: number | null) {
    return new Intl.NumberFormat(undefined, {
        style: "currency",
        currency: "EUR",
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(value ?? 0);
}

function formatDate(value?: string | null) {
    if (!value) return "--";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
        return "--";
    }

    return new Intl.DateTimeFormat(undefined, {
        dateStyle: "medium",
        timeStyle: "short",
    }).format(date);
}

function getDisplayRole(roleLabel: string) {
    return roleLabel === "Authenticated" ? "Visitor" : roleLabel;
}

function getNormalizedStatus(status?: string | null): SubscriptionStatus | null {
    if (!status) return null;
    return status.toUpperCase() as SubscriptionStatus;
}

function getSubscriptionStatusLabel(
    subscription: Subscription | null,
    isSupporter: boolean,
    hasFreeSubscription: boolean
): string | null {
    if (hasFreeSubscription) {
        return "Free access";
    }

    const normalizedStatus = getNormalizedStatus(subscription?.supporter_status);

    if (!normalizedStatus) {
        return null;
    }

    if (normalizedStatus === "ACTIVE") {
        return subscription?.cancel_at_period_end ? "Cancels at period end" : "Active";
    }

    if (normalizedStatus === "PAST_DUE") {
        return "Past due";
    }

    if (normalizedStatus === "CANCELED") {
        return isSupporter ? "Active until period end" : "Canceled";
    }

    return normalizedStatus;
}

export function getSupportUiState({
    roleLabel,
    isSupporter,
    hasFreeSubscription,
    donationList,
    currentSubscription,
    donationsLoading,
    subscriptionLoading,
    donationPending,
    subscriptionPending,
    portalPending,
    cancelPending,
}: SupportUiStateParams) {
    const totalDonated = donationList.reduce(
        (total, donation) => total + (donation.amount ?? 0),
        0
    );

    const latestDonation = donationList[0];
    const normalizedStatus = getNormalizedStatus(currentSubscription?.supporter_status);

    const latestDonationLabel = latestDonation
        ? `${formatCurrency(latestDonation.amount)} | ${formatDate(
              latestDonation.processed_at || latestDonation.createdAt
          )}`
        : "No donations yet";

    const historyItems: DonationHistoryItem[] = donationList.map((donation) => ({
        id: donation.id,
        amountLabel: formatCurrency(donation.amount),
        processedAtLabel: formatDate(donation.processed_at || donation.createdAt),
        donorName: donation.donor_name,
        donorEmail: donation.donor_email,
        paymentIntentId: donation.stripe_payment_intent_id,
    }));

    return {
        roleLabel: getDisplayRole(roleLabel),
        isSupporter,
        hasFreeSubscription,
        donationCount: donationList.length,
        totalDonatedLabel: formatCurrency(totalDonated),
        latestDonationLabel,
        billingPeriodEndLabel: currentSubscription
            ? formatDate(currentSubscription.period_end)
            : hasFreeSubscription
              ? "Included with role"
              : "--",
        subscriptionPriceLabel: hasFreeSubscription
            ? "Free"
            : currentSubscription
              ? formatCurrency(currentSubscription.price)
              : "--",
        periodStartLabel: currentSubscription
            ? formatDate(currentSubscription.period_start)
            : hasFreeSubscription
              ? "Assigned by admin role"
              : "--",
        subscriptionId: hasFreeSubscription
            ? "Managed by role"
            : currentSubscription?.stripe_subscription_id || "--",
        subscriptionStatus: getSubscriptionStatusLabel(
            currentSubscription,
            isSupporter,
            hasFreeSubscription
        ),
        rawSubscriptionStatus: normalizedStatus,
        cancelAtPeriodEnd: hasFreeSubscription
            ? false
            : normalizedStatus === "ACTIVE"
              ? Boolean(currentSubscription?.cancel_at_period_end)
              : false,
        isHistoryLoading: donationsLoading,
        isSubscriptionLoading: isSupporter && !hasFreeSubscription && subscriptionLoading,
        isActionLoading:
            donationPending || subscriptionPending || portalPending || cancelPending,
        donationPending,
        subscriptionPending,
        portalPending,
        historyItems,
    };
}
