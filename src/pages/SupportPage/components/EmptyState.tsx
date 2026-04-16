// src/pages/SupportPage/components/EmptyState.tsx
import { Box, Paper, Stack, Typography } from "@mui/material";
import { alpha, useTheme } from "@mui/material/styles";
import type { ReactNode } from "react";

type EmptyStateProps = {
    icon: ReactNode;
    title: string;
    description: string;
    action?: ReactNode;
};

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
    const theme = useTheme();

    return (
        <Paper
            variant="outlined"
            sx={{
                p: { xs: 3, md: 4 },
                minHeight: 260,
                display: "grid",
                placeItems: "center",
                textAlign: "center",
                backgroundColor: alpha(theme.palette.primary.main, 0.04),
            }}
        >
            <Stack spacing={2} alignItems="center" maxWidth={520}>
                <Box
                    sx={{
                        width: 56,
                        height: 56,
                        borderRadius: 3,
                        display: "grid",
                        placeItems: "center",
                        backgroundColor: alpha(theme.palette.primary.main, 0.1),
                        color: "primary.main",
                    }}
                >
                    {icon}
                </Box>

                <Typography variant="h6">{title}</Typography>
                <Typography variant="body2" color="text.secondary">
                    {description}
                </Typography>
                {action}
            </Stack>
        </Paper>
    );
}