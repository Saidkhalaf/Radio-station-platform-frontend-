import {
    Box,
    Button,
    Card,
    CardContent,
    Chip,
    Divider,
    Paper,
    Stack,
    Typography,
} from "@mui/material";
import { alpha, useTheme } from "@mui/material/styles";
import FavoriteRoundedIcon from "@mui/icons-material/FavoriteRounded";
import VolunteerActivismRoundedIcon from "@mui/icons-material/VolunteerActivismRounded";
import WorkspacePremiumRoundedIcon from "@mui/icons-material/WorkspacePremiumRounded";
import CreditCardRoundedIcon from "@mui/icons-material/CreditCardRounded";
import CancelRoundedIcon from "@mui/icons-material/CancelRounded";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import ShieldRoundedIcon from "@mui/icons-material/ShieldRounded";
import PaymentsRoundedIcon from "@mui/icons-material/PaymentsRounded";

import { StatCard } from "./StatCard";
import { StatusChip } from "./StatusChip";

type SupportHeroProps = {
    roleLabel: string;
    isSupporter: boolean;
    hasFreeSubscription: boolean;
    donationCount: number;
    totalDonatedLabel: string;
    latestDonationLabel: string;
    billingPeriodEndLabel: string;
    subscriptionPriceLabel: string;
    subscriptionStatus?: string | null;
    cancelAtPeriodEnd?: boolean | null;
    canDonate: boolean;
    canSubscribe: boolean;
    isActionLoading: boolean;
    donationPending: boolean;
    subscriptionPending: boolean;
    portalPending: boolean;
    onDonate: () => void;
    onSubscribe: () => void;
    onOpenPortal: () => void;
    onOpenCancelDialog: () => void;
};

export function SupportHero({
    roleLabel,
    isSupporter,
    hasFreeSubscription,
    donationCount,
    totalDonatedLabel,
    latestDonationLabel,
    billingPeriodEndLabel,
    subscriptionPriceLabel,
    subscriptionStatus,
    cancelAtPeriodEnd,
    canDonate,
    canSubscribe,
    isActionLoading,
    donationPending,
    subscriptionPending,
    portalPending,
    onDonate,
    onSubscribe,
    onOpenPortal,
    onOpenCancelDialog,
}: SupportHeroProps) {
    const theme = useTheme();
    const latestDonationParts = latestDonationLabel.split(" | ");

    return (
        <Box
            sx={{
                borderRadius: 4,
                p: { xs: 2.5, md: 4 },
                border: `1px solid ${theme.palette.divider}`,
                background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.12)} 0%, ${alpha(theme.palette.secondary.main, 0.08)} 100%)`,
            }}
        >
            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: { xs: "1fr", xl: "1.5fr 0.9fr" },
                    gap: 3,
                    alignItems: "stretch",
                }}
            >
                <Stack spacing={3} justifyContent="space-between">
                    <Stack spacing={1.5}>
                        <Chip
                            icon={<FavoriteRoundedIcon />}
                            label={
                                hasFreeSubscription
                                    ? "Radiohost access"
                                    : isSupporter
                                      ? "Supporter account"
                                      : "Support the station"
                            }
                            color={isSupporter ? "success" : "primary"}
                            sx={{ alignSelf: "flex-start" }}
                        />

                        <Typography
                            variant="h3"
                            sx={{
                                fontSize: { xs: "2rem", md: "2.75rem", lg: "3.25rem" },
                                lineHeight: 1.08,
                                maxWidth: "14ch",
                            }}
                        >
                            Support the sound you love.
                        </Typography>

                        <Typography
                            variant="h6"
                            color="text.secondary"
                            sx={{ maxWidth: 760, fontWeight: 500 }}
                        >
                            {hasFreeSubscription
                                ? "Your radiohost role includes supporter-level access for free. Donations remain available if you want to support the station."
                                : "Make a one-time donation, start a supporter subscription, or manage your billing in one polished place."}
                        </Typography>
                    </Stack>

                    <Box
                        sx={{
                            display: "grid",
                            gridTemplateColumns: {
                                xs: "1fr",
                                sm: "repeat(3, minmax(0, 1fr))",
                            },
                            gap: 2,
                        }}
                    >
                        <StatCard
                            label="Your role"
                            value={roleLabel}
                            icon={<ShieldRoundedIcon fontSize="small" />}
                        />
                        <StatCard
                            label="Donations"
                            value={donationCount}
                            icon={<VolunteerActivismRoundedIcon fontSize="small" />}
                        />
                        <StatCard
                            label="Total given"
                            value={totalDonatedLabel}
                            icon={<PaymentsRoundedIcon fontSize="small" />}
                        />
                    </Box>

                    <Stack
                        direction={{ xs: "column", sm: "row" }}
                        spacing={1.5}
                        useFlexGap
                        flexWrap="wrap"
                    >
                        {canDonate ? (
                            <Button
                                variant="contained"
                                size="large"
                                startIcon={<VolunteerActivismRoundedIcon />}
                                onClick={onDonate}
                                disabled={isActionLoading}
                            >
                                {donationPending ? "Opening donation..." : "Donate now"}
                            </Button>
                        ) : null}

                        {canSubscribe ? (
                            <Button
                                variant="outlined"
                                size="large"
                                startIcon={<WorkspacePremiumRoundedIcon />}
                                onClick={onSubscribe}
                                disabled={isActionLoading}
                            >
                                {subscriptionPending ? "Opening subscription..." : "Become a supporter"}
                            </Button>
                        ) : null}

                        {isSupporter && !hasFreeSubscription ? (
                            <>
                                <Button
                                    variant="contained"
                                    color="secondary"
                                    size="large"
                                    startIcon={<CreditCardRoundedIcon />}
                                    onClick={onOpenPortal}
                                    disabled={isActionLoading}
                                >
                                    {portalPending ? "Opening portal..." : "Manage billing"}
                                </Button>

                                <Button
                                    variant="outlined"
                                    color="error"
                                    size="large"
                                    startIcon={<CancelRoundedIcon />}
                                    onClick={onOpenCancelDialog}
                                    disabled={isActionLoading || Boolean(cancelAtPeriodEnd)}
                                >
                                    {Boolean(cancelAtPeriodEnd) ? "Already scheduled" : "Cancel subscription"}
                                </Button>
                            </>
                        ) : null}
                    </Stack>
                </Stack>

                <Card sx={{ height: "100%", backgroundColor: "background.paper" }}>
                    <CardContent sx={{ p: { xs: 2.5, md: 3 }, height: "100%" }}>
                        <Stack spacing={2.5} sx={{ height: "100%" }}>
                            <Stack
                                direction="row"
                                spacing={1}
                                alignItems="center"
                                justifyContent="space-between"
                            >
                                <Typography variant="h6">Account snapshot</Typography>

                                {isSupporter ? (
                                    <StatusChip
                                        status={subscriptionStatus}
                                        cancelAtPeriodEnd={cancelAtPeriodEnd}
                                    />
                                ) : (
                                    <Chip size="small" variant="outlined" label="No active subscription" />
                                )}
                            </Stack>

                            <Divider />

                            <Box
                                sx={{
                                    display: "grid",
                                    gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                                    gap: 2,
                                }}
                            >
                                <Paper variant="outlined" sx={{ p: 2 }}>
                                    <Typography variant="body2" color="text.secondary">
                                        Latest donation
                                    </Typography>
                                    <Typography variant="subtitle1" sx={{ mt: 0.5 }}>
                                        {latestDonationParts[0] || "No donations yet"}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        {latestDonationParts.length > 1
                                            ? latestDonationParts.slice(1).join(" | ")
                                            : "--"}
                                    </Typography>
                                </Paper>

                                <Paper variant="outlined" sx={{ p: 2 }}>
                                    <Typography variant="body2" color="text.secondary">
                                        Billing period end
                                    </Typography>
                                    <Typography variant="subtitle1" sx={{ mt: 0.5 }}>
                                        {billingPeriodEndLabel}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        {hasFreeSubscription ? "Complimentary supporter access" : subscriptionPriceLabel}
                                    </Typography>
                                </Paper>
                            </Box>

                            <Box sx={{ flexGrow: 1 }} />

                            <Paper
                                variant="outlined"
                                sx={{
                                    p: 2.25,
                                    backgroundColor: alpha(theme.palette.secondary.main, 0.05),
                                }}
                            >
                                <Stack direction="row" spacing={1.5} alignItems="flex-start">
                                    <Box
                                        sx={{
                                            width: 40,
                                            height: 40,
                                            borderRadius: 2,
                                            display: "grid",
                                            placeItems: "center",
                                            backgroundColor: alpha(theme.palette.secondary.main, 0.12),
                                            color: "secondary.main",
                                            flexShrink: 0,
                                        }}
                                    >
                                        <AutoAwesomeRoundedIcon fontSize="small" />
                                    </Box>

                                    <Box>
                                        <Typography variant="subtitle2">
                                            {hasFreeSubscription ? "Radiohost access enabled" : "Smooth support experience"}
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            {hasFreeSubscription
                                                ? "This account can use supporter-only radio features without a paid subscription because the role was assigned by an admin."
                                                : "Clear actions, consistent cards, and billing controls that feel part of the same product."}
                                        </Typography>
                                    </Box>
                                </Stack>
                            </Paper>
                        </Stack>
                    </CardContent>
                </Card>
            </Box>
        </Box>
    );
}
