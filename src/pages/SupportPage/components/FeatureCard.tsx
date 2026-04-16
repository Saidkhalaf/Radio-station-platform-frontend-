import { Box, Paper, Stack, Typography } from "@mui/material";
import { alpha } from "@mui/material/styles";
import type { ReactNode } from "react";

type FeatureCardProps = {
    icon: ReactNode;
    title: string;
    description: string;
};

export function FeatureCard({ icon, title, description }: FeatureCardProps) {
    return (
        <Paper
            elevation={0}
            sx={{
                p: 2.5,
                height: "100%",
                backgroundColor: "background.paper",
                border: "1px solid",
                borderColor: "divider",
            }}
        >
            <Stack spacing={1.5}>
                <Box
                    sx={{
                        width: 44,
                        height: 44,
                        borderRadius: 2,
                        display: "grid",
                        placeItems: "center",
                        backgroundColor: (theme) =>
                            theme.palette.mode === "dark"
                                ? alpha(theme.palette.secondary.main, 0.2)
                                : alpha(theme.palette.secondary.main, 0.12),
                        color: "secondary.main",
                    }}
                >
                    {icon}
                </Box>

                <Typography variant="subtitle1" color="text.primary" fontWeight={600}>
                    {title}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                    {description}
                </Typography>
            </Stack>
        </Paper>
    );
}