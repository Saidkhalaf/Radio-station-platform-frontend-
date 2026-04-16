import { useEffect, useMemo, useState } from "react";
import {
    Alert,
    Box,
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogContentText,
    DialogTitle,
    Stack,
} from "@mui/material";
import { useSearchParams } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";
import { useCancelSubscription } from "../../hooks/useCancelSubscription";
import { useCustomerPortal } from "../../hooks/useCustomerPortal";
import { useDonationCheckout } from "../../hooks/useDonationCheckout";
import { useDonations } from "../../hooks/useDonations";
import { useSubscription } from "../../hooks/useSubscription";
import { useSubscriptionCheckout } from "../../hooks/useSubscriptionCheckout";

import { getSupportUiState } from "./utils/supportPageUtils";
import { SupportHero } from "./components/SupportHero.tsx";
import { SupportFeatures } from "./components/SupportFeatures.tsx";
import { DonationSection } from "./components/DonationSection.tsx";
import { SubscriptionSection } from "./components/SubscriptionSection.tsx";
import { DonationHistorySection } from "./components/DonationHistorySection.tsx";
import { PaymentFeedbackDialog } from "./components/PaymentFeedbackDialog.tsx";

export default function SupportPage() {
    const { role, token, refreshUser } = useAuth();

    const [searchParams, setSearchParams] = useSearchParams();
    const paymentType = searchParams.get("type");
    const paymentResponse = searchParams.get("response");

    const [donationAmount, setDonationAmount] = useState<number>(10);
    const [cancelDialogOpen, setCancelDialogOpen] = useState(false);
    const [successMessage, setSuccessMessage] = useState<string | null>(null);

    const isRadiohost = role === "Radiohost";
    const isSupporter = role === "Supporter" || isRadiohost;
    const canDonate = Boolean(role);
    const canSubscribe = role === "Authenticated";
    const hasFreeSubscription = isRadiohost;
    const roleLabel = role ?? "Authenticated";

    const donations = useDonations(token as string);
    const subscription = useSubscription(token as string, role === "Supporter");

    const donationCheckout = useDonationCheckout(token as string);
    const subscriptionCheckout = useSubscriptionCheckout(token as string);
    const customerPortal = useCustomerPortal(token as string);
    const cancelSubscription = useCancelSubscription(token as string, {
        onSuccess: refreshUser,
    });

    const errorMessage = useMemo(
        () =>
            (donations.error as Error | null)?.message ||
            (subscription.error as Error | null)?.message ||
            (donationCheckout.error as Error | null)?.message ||
            (subscriptionCheckout.error as Error | null)?.message ||
            (customerPortal.error as Error | null)?.message ||
            (cancelSubscription.error as Error | null)?.message ||
            null,
        [
            cancelSubscription.error,
            customerPortal.error,
            donationCheckout.error,
            donations.error,
            subscription.error,
            subscriptionCheckout.error,
        ]
    );

    const donationList = donations.data ?? [];
    const currentSubscription = role === "Supporter" ? (subscription.data ?? null) : null;

    const uiState = getSupportUiState({
        roleLabel,
        isSupporter,
        hasFreeSubscription,
        donationList,
        currentSubscription,
        donationsLoading: donations.isLoading,
        subscriptionLoading: subscription.isLoading,
        donationPending: donationCheckout.isPending,
        subscriptionPending: subscriptionCheckout.isPending,
        portalPending: customerPortal.isPending,
        cancelPending: cancelSubscription.isPending,
    });

    useEffect(() => {
        if (paymentType === "donation" && paymentResponse === "success") {
            void donations.refetch();
        }

        if (paymentType === "subscription" && paymentResponse === "success" && role === "Supporter") {
            void subscription.refetch();
            void refreshUser();
        }
    }, [donations, paymentResponse, paymentType, refreshUser, role, subscription]);

    function clearPaymentFeedbackParams() {
        const nextParams = new URLSearchParams(searchParams);
        nextParams.delete("type");
        nextParams.delete("response");
        setSearchParams(nextParams, { replace: true });
    }

    async function handleDonation() {
        setSuccessMessage(null);
        await donationCheckout.mutateAsync(donationAmount);
    }

    async function handleSubscription() {
        setSuccessMessage(null);
        await subscriptionCheckout.mutateAsync();
    }

    async function handleOpenPortal() {
        setSuccessMessage(null);
        await customerPortal.mutateAsync();
    }

    async function handleCancelSubscription() {
        const response = await cancelSubscription.mutateAsync();
        setSuccessMessage(response.message);
        setCancelDialogOpen(false);
    }

    return (
        <Box
            sx={{
                width: "100%",
                minHeight: "calc(100vh - 64px)",
                backgroundColor: "background.default",
            }}
        >
            <PaymentFeedbackDialog
                type={paymentType}
                response={paymentResponse}
                onClose={clearPaymentFeedbackParams}
                autoHideDuration={4500}
            />

            <Box
                sx={{
                    width: "100%",
                    maxWidth: "1600px",
                    marginInline: "auto",
                    px: { xs: 2, sm: 3, md: 4, lg: 5 },
                    py: { xs: 3, md: 4 },
                }}
            >
                <Stack spacing={3}>
                    <SupportHero
                        roleLabel={uiState.roleLabel}
                        isSupporter={uiState.isSupporter}
                        hasFreeSubscription={uiState.hasFreeSubscription}
                        donationCount={uiState.donationCount}
                        totalDonatedLabel={uiState.totalDonatedLabel}
                        latestDonationLabel={uiState.latestDonationLabel}
                        billingPeriodEndLabel={uiState.billingPeriodEndLabel}
                        subscriptionPriceLabel={uiState.subscriptionPriceLabel}
                        subscriptionStatus={uiState.subscriptionStatus}
                        cancelAtPeriodEnd={uiState.cancelAtPeriodEnd}
                        canDonate={canDonate}
                        canSubscribe={canSubscribe}
                        isActionLoading={uiState.isActionLoading}
                        donationPending={uiState.donationPending}
                        subscriptionPending={uiState.subscriptionPending}
                        portalPending={uiState.portalPending}
                        onDonate={handleDonation}
                        onSubscribe={handleSubscription}
                        onOpenPortal={handleOpenPortal}
                        onOpenCancelDialog={() => setCancelDialogOpen(true)}
                    />

                    {errorMessage ? <Alert severity="error">{errorMessage}</Alert> : null}
                    {successMessage ? <Alert severity="success">{successMessage}</Alert> : null}

                    <SupportFeatures />

                    <Box
                        sx={{
                            display: "grid",
                            gridTemplateColumns: { xs: "1fr", xl: "0.95fr 1.35fr" },
                            gap: 3,
                            alignItems: "stretch",
                        }}
                    >
                        <DonationSection
                            donationAmount={donationAmount}
                            canDonate={canDonate}
                            isActionLoading={uiState.isActionLoading}
                            donationPending={uiState.donationPending}
                            onDonationAmountChange={setDonationAmount}
                            onDonate={handleDonation}
                        />

                        <SubscriptionSection
                            isSupporter={uiState.isSupporter}
                            hasFreeSubscription={uiState.hasFreeSubscription}
                            isLoading={uiState.isSubscriptionLoading}
                            subscriptionStatus={uiState.subscriptionStatus}
                            cancelAtPeriodEnd={uiState.cancelAtPeriodEnd}
                            priceLabel={uiState.subscriptionPriceLabel}
                            periodStartLabel={uiState.periodStartLabel}
                            periodEndLabel={uiState.billingPeriodEndLabel}
                            subscriptionId={uiState.subscriptionId}
                            canSubscribe={canSubscribe}
                            isActionLoading={uiState.isActionLoading}
                            subscriptionPending={uiState.subscriptionPending}
                            portalPending={uiState.portalPending}
                            onSubscribe={handleSubscription}
                            onOpenPortal={handleOpenPortal}
                            onOpenCancelDialog={() => setCancelDialogOpen(true)}
                        />
                    </Box>

                    <DonationHistorySection
                        isLoading={uiState.isHistoryLoading}
                        donations={uiState.historyItems}
                    />
                </Stack>
            </Box>

            <Dialog
                open={cancelDialogOpen}
                onClose={() => setCancelDialogOpen(false)}
                maxWidth="xs"
                fullWidth
            >
                <DialogTitle>Cancel subscription?</DialogTitle>

                <DialogContent>
                    <DialogContentText>
                        Your subscription will be marked to cancel at the end of the current billing period.
                    </DialogContentText>
                </DialogContent>

                <DialogActions>
                    <Button onClick={() => setCancelDialogOpen(false)}>
                        Keep subscription
                    </Button>

                    <Button
                        color="error"
                        variant="contained"
                        onClick={handleCancelSubscription}
                        disabled={cancelSubscription.isPending}
                    >
                        {cancelSubscription.isPending ? "Cancelling..." : "Cancel subscription"}
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
}
