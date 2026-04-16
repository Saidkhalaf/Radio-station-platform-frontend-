import RadioRoundedIcon from "@mui/icons-material/RadioRounded";
import WorkspacePremiumRoundedIcon from "@mui/icons-material/WorkspacePremiumRounded";
import InsightsRoundedIcon from "@mui/icons-material/InsightsRounded";
import { Box } from "@mui/material";
import { FeatureCard } from "./FeatureCard";

export function SupportFeatures() {
    return (
        <Box
            sx={{
                display: "grid",
                gridTemplateColumns: {
                    xs: "1fr",
                    md: "repeat(3, minmax(0, 1fr))",
                },
                gap: 2,
            }}
        >
            <FeatureCard
                icon={<RadioRoundedIcon fontSize="small" />}
                title="One-time donations"
                description="Choose an amount and go directly to Stripe Checkout with a quick, simple flow."
            />
            <FeatureCard
                icon={<WorkspacePremiumRoundedIcon fontSize="small" />}
                title="Recurring support"
                description="Become a supporter and keep your contribution active without repeating the same steps every month."
            />
            <FeatureCard
                icon={<InsightsRoundedIcon fontSize="small" />}
                title="Clear account history"
                description="See your donations and subscription details in one place with a cleaner overview."
            />
        </Box>
    );
}