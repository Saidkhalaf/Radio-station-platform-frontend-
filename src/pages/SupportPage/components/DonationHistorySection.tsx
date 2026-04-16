// src/pages/SupportPage/components/DonationHistorySection.tsx
import { Box, CircularProgress, Divider, List, ListItem, ListItemText, Stack, Typography } from "@mui/material";
import HistoryRoundedIcon from "@mui/icons-material/HistoryRounded";
import { EmptyState } from "./EmptyState";
import {SurfaceCard} from "./surfaceCard.tsx";

export type DonationHistoryItem = {
    id: number | string;
    amountLabel: string;
    processedAtLabel: string;
    paymentIntentId?: string | null;
};

type DonationHistorySectionProps = {
    isLoading: boolean;
    donations: DonationHistoryItem[];
};

export function DonationHistorySection({
                                           isLoading,
                                           donations,
                                       }: DonationHistorySectionProps) {
    return (
        <SurfaceCard
            title="Donation history"
            subtitle="A clear view of your processed donations."
            icon={<HistoryRoundedIcon color="primary" />}
        >
            {isLoading ? (
                <Stack
                    spacing={2}
                    alignItems="center"
                    justifyContent="center"
                    sx={{ minHeight: 220 }}
                >
                    <CircularProgress />
                    <Typography variant="body2" color="text.secondary">
                        Loading donation history...
                    </Typography>
                </Stack>
            ) : donations.length === 0 ? (
                <EmptyState
                    icon={<HistoryRoundedIcon />}
                    title="No donations yet"
                    description="Once donations are processed, they will appear here with amount, date, and payment details."
                />
            ) : (
                <List sx={{ p: 0 }}>
                    {donations.map((donation, index) => (
                        <Box key={donation.id}>
                            <ListItem
                                sx={{
                                    px: 0,
                                    py: 2.25,
                                    alignItems: "flex-start",
                                }}
                            >
                                <ListItemText
                                    primary={
                                        <Stack
                                            direction={{ xs: "column", md: "row" }}
                                            spacing={1}
                                            justifyContent="space-between"
                                        >
                                            <Typography variant="subtitle1">
                                                {donation.amountLabel}
                                            </Typography>

                                            <Typography variant="body2" color="text.secondary">
                                                {donation.processedAtLabel}
                                            </Typography>
                                        </Stack>
                                    }
                                />
                            </ListItem>

                            {index < donations.length - 1 ? <Divider /> : null}
                        </Box>
                    ))}
                </List>
            )}
        </SurfaceCard>
    );
}