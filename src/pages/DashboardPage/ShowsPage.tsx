import { useEffect, useState } from "react";
import {
    Container,
    Typography,
    Box,
    CircularProgress,
    Alert,
    Grid,
} from "@mui/material";
import { useAuth } from "../../context/AuthContext";
import { fetchShows } from "../../services/contentService";
import type { Show } from "../../models/content";
import { ShowCard } from "../../components/ShowCard";

function ShowsPage() {
    const { token } = useAuth();
    const [shows, setShows] = useState<Show[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        loadShows();
    }, []);

    const loadShows = async () => {

        try {
            setIsLoading(true);
            setError(null);
            const data = await fetchShows(token);
            setShows(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Failed to load shows");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Container maxWidth="xl" sx={{ py: 4 }}>
            <Box sx={{ mb: 4 }}>
                <Typography
                    variant="h4"
                    component="h1"
                    sx={{
                        fontWeight: 700,
                        textTransform: "uppercase",
                        mb: 1,
                    }}
                >
                    Shows
                </Typography>
            </Box>

            {isLoading && (
                <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
                    <CircularProgress />
                </Box>
            )}

            {error && (
                <Alert severity="error" sx={{ mb: 3 }}>
                    {error}
                </Alert>
            )}

            {!isLoading && !error && (
                <>
                    {shows.length === 0 ? (
                        <Box
                            sx={{
                                textAlign: "center",
                                py: 8,
                            }}
                        >
                            <Typography variant="h6" color="text.secondary">
                                No shows available yet
                            </Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                                Check back later for new content
                            </Typography>
                        </Box>
                    ) : (
                        <Grid container spacing={3}>
                            {shows.map((show) => (
                                <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={show.id}>
                                    <ShowCard show={show} />
                                </Grid>
                            ))}
                        </Grid>
                    )}
                </>
            )}
        </Container>
    );
}

export default ShowsPage;