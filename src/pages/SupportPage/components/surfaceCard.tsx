import { Box, Card, CardContent, Stack, Typography } from "@mui/material";
import type { ReactNode } from "react";

type SurfaceCardProps = {
    title: string;
    subtitle?: string;
    icon?: ReactNode;
    children: ReactNode;
};

export function SurfaceCard({ title, subtitle, icon, children }: SurfaceCardProps) {
    return (
        <Card sx={{ height: "100%" }}>
            <CardContent sx={{ p: { xs: 2.5, md: 3 } }}>
                <Stack spacing={3}>
                    <Stack direction="row" spacing={1.25} alignItems="center">
                        {icon}
                        <Box>
                            <Typography variant="h6">{title}</Typography>
                            {subtitle ? (
                                <Typography variant="body2" color="text.secondary">
                                    {subtitle}
                                </Typography>
                            ) : null}
                        </Box>
                    </Stack>

                    {children}
                </Stack>
            </CardContent>
        </Card>
    );
}