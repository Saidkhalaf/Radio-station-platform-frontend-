import { Box, Paper, Stack, Typography } from "@mui/material";
import { alpha, useTheme } from "@mui/material/styles";
import type { ReactNode } from "react";

type StatCardProps = {
    label: string;
    value: string | number;
    icon: ReactNode;
};

export function StatCard({ label, value, icon }: StatCardProps) {
    const theme = useTheme();

    return (
        <Paper
            variant="outlined"
            sx={{
                p: 2,
                height: "100%",
                minHeight: 128,
                backgroundColor: alpha(theme.palette.primary.main, 0.05),
                display: "flex",
                alignItems: "center",
            }}
        >
            <Stack spacing={1.5} sx={{ width: "100%" }}>
                <Box
                    sx={{
                        width: 42,
                        height: 42,
                        borderRadius: 2,
                        display: "grid",
                        placeItems: "center",
                        backgroundColor: alpha(theme.palette.primary.main, 0.12),
                        color: "primary.main",
                        flexShrink: 0,
                    }}
                >
                    {icon}
                </Box>

                <Box minWidth={0}>
                    <Typography variant="body2" color="text.secondary">
                        {label}
                    </Typography>

                    <Typography
                        variant="h6"
                        sx={{
                            mt: 0.5,
                            lineHeight: 1.25,
                            wordBreak: "break-word",
                            overflowWrap: "anywhere",
                            fontSize: { xs: "1.1rem", md: "1.25rem" },
                        }}
                    >
                        {value}
                    </Typography>
                </Box>
            </Stack>
        </Paper>
    );
}