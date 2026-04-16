import { Box, Button, CircularProgress, Paper, Stack, Typography } from "@mui/material";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import CalendarMonthRoundedIcon from "@mui/icons-material/CalendarMonthRounded";
import PaymentsRoundedIcon from "@mui/icons-material/PaymentsRounded";
import CreditCardRoundedIcon from "@mui/icons-material/CreditCardRounded";
import CancelRoundedIcon from "@mui/icons-material/CancelRounded";
import WorkspacePremiumRoundedIcon from "@mui/icons-material/WorkspacePremiumRounded";

import { EmptyState } from "./EmptyState";
import { StatCard } from "./StatCard";
import { SurfaceCard } from "./surfaceCard.tsx";

type SubscriptionSectionProps = {
    isSupporter: boolean;
    hasFreeSubscription: boolean;
    isLoading: boolean;
    subscriptionStatus?: string | null;
    cancelAtPeriodEnd?: boolean | null;
    priceLabel: string;
    periodStartLabel: string;
    periodEndLabel: string;
    subscriptionId: string;
    canSubscribe: boolean;
    isActionLoading: boolean;
    subscriptionPending: boolean;
    portalPending: boolean;
    onSubscribe: () => void;
    onOpenPortal: () => void;
    onOpenCancelDialog: () => void;
};

export function SubscriptionSection({
    isSupporter,
    hasFreeSubscription,
    isLoading,
    subscriptionStatus,
    cancelAtPeriodEnd,
    priceLabel,
    periodStartLabel,
    periodEndLabel,
    subscriptionId,
    canSubscribe,
    isActionLoading,
    subscriptionPending,
    portalPending,
    onSubscribe,
    onOpenPortal,
    onOpenCancelDialog,
}: SubscriptionSectionProps) {
    return (
        <SurfaceCard
            title="Subscription"
            subtitle={
                hasFreeSubscription
                    ? "See the complimentary supporter access granted by your radiohost role."
                    : "See your supporter status and manage recurring billing."
            }
            icon={<WorkspacePremiumRoundedIcon color="primary" />}
        >
            {isLoading ? (
                <Stack
                    spacing={2}
                    alignItems="center"
                    justifyContent="center"
                    sx={{ minHeight: 280 }}
                >
                    <CircularProgress />
                    <Typography variant="body2" color="text.secondary">
                        Loading subscription details...
                    </Typography>
                </Stack>
            ) : isSupporter ? (
                <Stack spacing={2.5}>
                    <Box
                        sx={{
                            display: "grid",
                            gridTemplateColumns: {
                                xs: "1fr",
                                sm: "repeat(2, minmax(0, 1fr))",
                            },
                            gap: 2,
                        }}
                    >
                        <StatCard
                            label="Status"
                            value={subscriptionStatus || "Unknown"}
                            icon={<CheckCircleRoundedIcon fontSize="small" />}
                        />
                        <StatCard
                            label="Price"
                            value={priceLabel}
                            icon={<PaymentsRoundedIcon fontSize="small" />}
                        />
                        <StatCard
                            label="Period start"
                            value={periodStartLabel}
                            icon={<CalendarMonthRoundedIcon fontSize="small" />}
                        />
                        <StatCard
                            label="Period end"
                            value={periodEndLabel}
                            icon={<CalendarMonthRoundedIcon fontSize="small" />}
                        />
                    </Box>

                    <Paper variant="outlined" sx={{ p: { xs: 2, md: 2.5 } }}>
                        <Stack spacing={2}>
                            <Box sx={{ minWidth: 0 }}>
                                <Typography variant="body2" color="text.secondary">
                                    Subscription ID
                                </Typography>

                                <Typography
                                    variant="body2"
                                    sx={{
                                        mt: 0.5,
                                        wordBreak: "break-all",
                                        color: "text.primary",
                                    }}
                                >
                                    {subscriptionId}
                                </Typography>
                            </Box>

                            <Stack
                                direction={{ xs: "column", sm: "row" }}
                                spacing={1.5}
                                sx={{ width: "100%" }}
                            >
                                <Button
                                    variant="contained"
                                    color="secondary"
                                    startIcon={<CreditCardRoundedIcon />}
                                    onClick={onOpenPortal}
                                    disabled={isActionLoading || hasFreeSubscription}
                                    fullWidth
                                >
                                    {hasFreeSubscription
                                        ? "No billing required"
                                        : portalPending
                                          ? "Opening..."
                                          : "Manage billing"}
                                </Button>

                                <Button
                                    variant="outlined"
                                    color="error"
                                    startIcon={<CancelRoundedIcon />}
                                    onClick={onOpenCancelDialog}
                                    disabled={hasFreeSubscription || isActionLoading || Boolean(cancelAtPeriodEnd)}
                                    fullWidth
                                >
                                    {hasFreeSubscription
                                        ? "Role-managed access"
                                        : Boolean(cancelAtPeriodEnd)
                                          ? "Already scheduled"
                                          : "Cancel plan"}
                                </Button>
                            </Stack>
                        </Stack>
                    </Paper>
                </Stack>
            ) : (
                <EmptyState
                    icon={<WorkspacePremiumRoundedIcon />}
                    title="You are ready to become a supporter"
                    description="Start a recurring subscription to unlock supporter status and manage everything later from the billing portal."
                    action={
                        <Button
                            variant="contained"
                            size="large"
                            startIcon={<WorkspacePremiumRoundedIcon />}
                            onClick={onSubscribe}
                            disabled={!canSubscribe || isActionLoading}
                        >
                            {subscriptionPending ? "Opening subscription..." : "Start subscription"}
                        </Button>
                    }
                />
            )}
        </SurfaceCard>
    );
}
