import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import {
    Container,
    Typography,
    Box,
    CircularProgress,
    Alert,
    Card,
    CardContent,
    CardMedia,
    Grid,
    Button,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useAuth } from "../../context/AuthContext";
import { fetchShowWithEpisodes } from "../../services/contentService";
import type { Show } from "../../models/content";
import { EpisodeCard } from "../../components/EpisodeCard";

function formatShowDate(date: string | null | undefined) {
    if (!date) return null;

    const parsedDate = new Date(date);
    if (Number.isNaN(parsedDate.getTime())) return null;

    return parsedDate.toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
    });
}

function ShowDetailsPage() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { token, hasSupporterAccess } = useAuth();
    const [show, setShow] = useState<Show | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        loadShowDetails();
    }, [id, hasSupporterAccess, token]);

    const loadShowDetails = async () => {
        if (!id) return;

        try {
            setIsLoading(true);
            setError(null);
            const data = await fetchShowWithEpisodes(token, id, hasSupporterAccess);
            setShow(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Failed to load show details");
        } finally {
            setIsLoading(false);
        }
    };

    if (isLoading) {
        return (
            <Container maxWidth="xl" sx={{ py: 4 }}>
                <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
                    <CircularProgress />
                </Box>
            </Container>
        );
    }

    if (error) {
        return (
            <Container maxWidth="xl" sx={{ py: 4 }}>
                <Alert severity="error" sx={{ mb: 3 }}>
                    {error}
                </Alert>
                <Button
                    startIcon={<ArrowBackIcon />}
                    onClick={() => navigate("/dashboard")}
                    variant="outlined"
                >
                    Back to Dashboard
                </Button>
            </Container>
        );
    }

    if (!show) {
        return (
            <Container maxWidth="xl" sx={{ py: 4 }}>
                <Alert severity="warning" sx={{ mb: 3 }}>
                    Show not found
                </Alert>
                <Button
                    startIcon={<ArrowBackIcon />}
                    onClick={() => navigate("/dashboard")}
                    variant="outlined"
                >
                    Back to Dashboard
                </Button>
            </Container>
        );
    }

    const episodes = show.episodes || [];
    const hasEpisodes = episodes.length > 0;
    const showStartDate = formatShowDate(show.Start || show.start);
    const showEndDate = formatShowDate(show.Ends || show.ends);

    return (
        <Container maxWidth="xl" sx={{ py: 4 }}>
            <Box sx={{ mb: 3 }}>
                <Button
                    startIcon={<ArrowBackIcon />}
                    onClick={() => navigate("/dashboard")}
                    variant="text"
                    sx={{ textTransform: "none" }}
                >
                    Back to Shows
                </Button>
            </Box>

            <Card
                sx={{
                    mb: 4,
                    overflow: "hidden",
                    background: (theme) =>
                        theme.palette.mode === "light"
                            ? "linear-gradient(135deg, #5b7c8f 0%, #4a6b7d 100%)"
                            : "linear-gradient(135deg, #2d3e4f 0%, #1f2d3d 100%)",
                    color: "#ffffff",
                }}
            >
                <Box
                    sx={{
                        display: "flex",
                        flexDirection: { xs: "column", md: "row" },
                    }}
                >
                    {show.cover_image && (
                        <CardMedia
                            component="img"
                            sx={{
                                width: { xs: "100%", md: 320 },
                                height: { xs: 320, md: 320 },
                                objectFit: "cover",
                                flexShrink: 0,
                            }}
                            image={show.cover_image}
                            alt={show.Title || show.title || "Show"}
                        />
                    )}
                    <CardContent
                        sx={{
                            flex: 1,
                            p: 4,
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "flex-end",
                        }}
                    >
                        {show.artists && (
                            <Typography
                                variant="caption"
                                sx={{
                                    display: "block",
                                    textTransform: "uppercase",
                                    fontWeight: 600,
                                    mb: 2,
                                    opacity: 0.9,
                                    letterSpacing: 1.5,
                                }}
                            >
                                Radio Show
                            </Typography>
                        )}

                        <Typography
                            variant="h2"
                            component="h1"
                            sx={{
                                fontWeight: 900,
                                textTransform: "uppercase",
                                mb: 3,
                                fontSize: { xs: "2.5rem", md: "3.5rem", lg: "4.5rem" },
                                lineHeight: 1.1,
                                letterSpacing: "-0.02em",
                            }}
                        >
                            {show.Title || show.title || "Untitled Show"}
                        </Typography>

                        <Box sx={{ display: "flex", alignItems: "center", gap: 1, flexWrap: "wrap", opacity: 0.95 }}>
                            {show.artists && (
                                <Typography variant="body1" sx={{ fontWeight: 600 }}>
                                    {show.artists}
                                </Typography>
                            )}

                            {show.artists && (showStartDate || showEndDate || hasEpisodes) && (
                                <Typography variant="body1" sx={{ opacity: 0.7 }}>
                                    |
                                </Typography>
                            )}

                            {showStartDate && (
                                <Typography variant="body1">
                                    Starts {showStartDate}
                                </Typography>
                            )}

                            {showStartDate && (showEndDate || hasEpisodes) && (
                                <Typography variant="body1" sx={{ opacity: 0.7 }}>
                                    |
                                </Typography>
                            )}

                            {showEndDate && (
                                <Typography variant="body1">
                                    Ends {showEndDate}
                                </Typography>
                            )}

                            {showEndDate && hasEpisodes && (
                                <Typography variant="body1" sx={{ opacity: 0.7 }}>
                                    |
                                </Typography>
                            )}

                            {hasEpisodes && (
                                <Typography variant="body1">
                                    {episodes.length} episode{episodes.length !== 1 ? "s" : ""}
                                </Typography>
                            )}
                        </Box>

                        {(show.Description || show.description) && (
                            <Typography
                                variant="body2"
                                sx={{
                                    mt: 3,
                                    opacity: 0.85,
                                    maxWidth: "600px",
                                    lineHeight: 1.6,
                                }}
                            >
                                {show.Description || show.description}
                            </Typography>
                        )}
                    </CardContent>
                </Box>
            </Card>

            <Box sx={{ mb: 3 }}>
                <Typography
                    variant="h5"
                    component="h2"
                    sx={{ fontWeight: 700, textTransform: "uppercase", mb: 3 }}
                >
                    Episodes
                </Typography>

                {!hasEpisodes ? (
                    <Alert severity="info">
                        No episodes available for this show yet.
                    </Alert>
                ) : (
                    <Grid container spacing={3}>
                        {episodes.map((episode, index) => (
                            <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={episode.id || index}>
                                <EpisodeCard
                                    episode={episode}
                                    showId={id || ""}
                                    showTrackCount={hasSupporterAccess}
                                />
                            </Grid>
                        ))}
                    </Grid>
                )}
            </Box>
        </Container>
    );
}

export default ShowDetailsPage;
