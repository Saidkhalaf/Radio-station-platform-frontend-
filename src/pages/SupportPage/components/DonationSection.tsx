// src/pages/SupportPage/components/DonationSection.tsx
import { Button, Chip, Paper, Stack, TextField, Typography } from "@mui/material";
import { alpha, useTheme } from "@mui/material/styles";
import OpenInNewRoundedIcon from "@mui/icons-material/OpenInNewRounded";
import VolunteerActivismRoundedIcon from "@mui/icons-material/VolunteerActivismRounded";
import {SurfaceCard} from "./surfaceCard.tsx";

const DONATION_PRESETS = [5, 10, 20, 50];

type DonationSectionProps = {
    donationAmount: number;
    canDonate: boolean;
    isActionLoading: boolean;
    donationPending: boolean;
    onDonationAmountChange: (value: number) => void;
    onDonate: () => void;
};

export function DonationSection({
                                    donationAmount,
                                    canDonate,
                                    isActionLoading,
                                    donationPending,
                                    onDonationAmountChange,
                                    onDonate,
                                }: DonationSectionProps) {
    const theme = useTheme();

    return (
        <SurfaceCard
            title="Make a donation"
            subtitle="Select an amount before opening Stripe Checkout."
            icon={<VolunteerActivismRoundedIcon color="primary" />}
        >
            <Stack spacing={3}>
                <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                    {DONATION_PRESETS.map((preset) => (
                        <Chip
                            key={preset}
                            clickable
                            color={donationAmount === preset ? "primary" : "default"}
                            variant={donationAmount === preset ? "filled" : "outlined"}
                            label={`€${preset}`}
                            onClick={() => onDonationAmountChange(preset)}
                        />
                    ))}
                </Stack>

                <TextField
                    type="number"
                    label="Donation amount"
                    value={donationAmount}
                    onChange={(event) =>
                        onDonationAmountChange(Math.max(1, Number(event.target.value || 0)))
                    }
                    slotProps={{
                        htmlInput: {
                            min: 1,
                            step: 1,
                        },
                    }}
                    helperText="Amount is sent in euros."
                    fullWidth
                />

                <Button
                    variant="contained"
                    size="large"
                    startIcon={<OpenInNewRoundedIcon />}
                    onClick={onDonate}
                    disabled={!canDonate || isActionLoading}
                    fullWidth
                >
                    {donationPending ? "Opening donation..." : `Donate €${donationAmount}`}
                </Button>

                <Paper
                    variant="outlined"
                    sx={{
                        p: 2,
                        backgroundColor: alpha(theme.palette.primary.main, 0.04),
                    }}
                >
                    <Typography variant="body2" color="text.secondary">
                        Quick presets improve speed, while the amount field keeps the flow flexible.
                    </Typography>
                </Paper>
            </Stack>
        </SurfaceCard>
    );
}