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
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    Button,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { useAuth } from "../../context/AuthContext";
import { fetchEpisodeWithTracks } from "../../services/contentService";
import type { Episode, MediaLink, TracklistItem } from "../../models/content";
import { MediaLinkCard } from "../../components/MediaLinkCard";

function getEpisodeMediaLinks(episode: Episode | null): MediaLink[] {
    if (!episode?.media_links) return [];

    if (Array.isArray(episode.media_links)) {
        return episode.media_links;
    }

    if (
        typeof episode.media_links === "object" &&
        "data" in episode.media_links &&
        Array.isArray((episode.media_links as { data?: MediaLink[] }).data)
    ) {
        return (episode.media_links as { data: MediaLink[] }).data;
    }

    return [];
}

function EpisodeDetailsPage() {
    const { id, episodeId } = useParams<{ id: string; episodeId: string }>();
    const navigate = useNavigate();
    const { token, hasSupporterAccess } = useAuth();
    const [episode, setEpisode] = useState<Episode | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    
    useEffect(() => {
        loadEpisodeDetails();
    }, [episodeId, hasSupporterAccess, token]);

    const loadEpisodeDetails = async () => {
        if (!episodeId) return;

        try {
            setIsLoading(true);
            setError(null);
            // Fetch episode with tracklists for users with supporter-equivalent access.
            const data = await fetchEpisodeWithTracks(token, episodeId, hasSupporterAccess);
            setEpisode(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Failed to load episode details");
        } finally {
            setIsLoading(false);
        }
    };

    const formatDateTime = (date: string | null | undefined) => {
        if (!date) return "N/A";
        try {
            return new Date(date).toLocaleString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
                hour: "numeric",
                minute: "2-digit",
            });
        } catch {
            return "N/A";
        }
    };

    const formatDuration = (start: string | null | undefined, end: string | null | undefined) => {
        if (!start || !end) return null;
        try {
            const startDate = new Date(start);
            const endDate = new Date(end);
            const durationMs = endDate.getTime() - startDate.getTime();
            const hours = Math.floor(durationMs / (1000 * 60 * 60));
            const minutes = Math.floor((durationMs % (1000 * 60 * 60)) / (1000 * 60));
            return `${hours}h ${minutes}m`;
        } catch {
            return null;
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
                    onClick={() => navigate(`/show/${id}`)}
                    variant="outlined"
                >
                    Back to Show
                </Button>
            </Container>
        );
    }

    if (!episode) {
        return (
            <Container maxWidth="xl" sx={{ py: 4 }}>
                <Alert severity="warning" sx={{ mb: 3 }}>
                    Episode not found
                </Alert>
                <Button
                    startIcon={<ArrowBackIcon />}
                    onClick={() => navigate(`/show/${id}`)}
                    variant="outlined"
                >
                    Back to Show
                </Button>
            </Container>
        );
    }

    const tracklistItems = episode.track_id?.tracklist_items || [];
    const hasTracklist = tracklistItems.length > 0;
    const duration = formatDuration(episode.StartTime, episode.EndTime);
    const mediaLinks = getEpisodeMediaLinks(episode);

    return (
        <Container maxWidth="xl" sx={{ py: 4 }}>
            {/* Back Button */}
            <Box sx={{ mb: 3 }}>
                <Button
                    startIcon={<ArrowBackIcon />}
                    onClick={() => navigate(`/show/${id}`)}
                    variant="text"
                    sx={{ textTransform: "none" }}
                >
                    Back to Show
                </Button>
            </Box>

            {/* Episode Header Card */}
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
                    {episode.cover_image && (
                        <CardMedia
                            component="img"
                            sx={{
                                width: { xs: "100%", md: 300 },
                                height: { xs: 300, md: 300 },
                                objectFit: "cover",
                                flexShrink: 0,
                            }}
                            image={episode.cover_image}
                            alt={episode.Title || "Episode"}
                        />
                    )}
                    <CardContent sx={{ flex: 1, p: 4, display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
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
                            Episode
                        </Typography>
                        
                        <Typography
                            variant="h3"
                            component="h1"
                            sx={{
                                fontWeight: 900,
                                textTransform: "uppercase",
                                mb: 3,
                                fontSize: { xs: "2rem", md: "2.5rem", lg: "3rem" },
                                lineHeight: 1.2,
                                letterSpacing: "-0.02em",
                            }}
                        >
                            {episode.Title || "Untitled Episode"}
                        </Typography>

                        <Box sx={{ display: "flex", alignItems: "center", gap: 1, flexWrap: "wrap", opacity: 0.95, mb: 2 }}>
                            <Typography variant="body1">
                                {formatDateTime(episode.StartTime)}
                            </Typography>
                            
                            {duration && (
                                <>
                                    <Typography variant="body1" sx={{ opacity: 0.7 }}>•</Typography>
                                    <Typography variant="body1">
                                        {duration}
                                    </Typography>
                                </>
                            )}

                            {hasSupporterAccess && hasTracklist && (
                                <>
                                    <Typography variant="body1" sx={{ opacity: 0.7 }}>•</Typography>
                                    <Typography variant="body1">
                                        {tracklistItems.length} track{tracklistItems.length !== 1 ? 's' : ''}
                                    </Typography>
                                </>
                            )}
                        </Box>

                        {episode.Description && (
                            <Typography
                                variant="body2"
                                sx={{ 
                                    opacity: 0.85,
                                    maxWidth: "600px",
                                    lineHeight: 1.6,
                                }}
                            >
                                {episode.Description}
                            </Typography>
                        )}
                    </CardContent>
                </Box>
            </Card>

            {/* Media Links Section */}
            {mediaLinks.length > 0 && (
                <Box sx={{ mb: 4 }}>
                    <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 3 }}>
                        <Typography
                            variant="h5"
                            component="h2"
                            sx={{ fontWeight: 700, textTransform: "uppercase" }}
                        >
                            Listen & Watch
                        </Typography>
                        {mediaLinks.length > 4 && (
                            <Button
                                endIcon={<ArrowForwardIcon />}
                                variant="text"
                                sx={{ textTransform: "none" }}
                            >
                                View All ({mediaLinks.length})
                            </Button>
                        )}
                    </Box>

                    <Box
                        sx={{
                            display: "flex",
                            gap: 2,
                            overflowX: "auto",
                            pb: 2,
                            "&::-webkit-scrollbar": {
                                height: 8,
                            },
                            "&::-webkit-scrollbar-track": {
                                backgroundColor: (theme) =>
                                    theme.palette.mode === "light"
                                        ? "rgba(0, 0, 0, 0.05)"
                                        : "rgba(255, 255, 255, 0.05)",
                                borderRadius: 4,
                            },
                            "&::-webkit-scrollbar-thumb": {
                                backgroundColor: (theme) =>
                                    theme.palette.mode === "light"
                                        ? "rgba(0, 0, 0, 0.2)"
                                        : "rgba(255, 255, 255, 0.2)",
                                borderRadius: 4,
                                "&:hover": {
                                    backgroundColor: (theme) =>
                                        theme.palette.mode === "light"
                                            ? "rgba(0, 0, 0, 0.3)"
                                            : "rgba(255, 255, 255, 0.3)",
                                },
                            },
                        }}
                    >
                        {mediaLinks.slice(0, 6).map((link, index) => (
                            <Box key={link.id || index} sx={{ flexShrink: 0 }}>
                                <MediaLinkCard mediaLink={link} />
                            </Box>
                        ))}
                    </Box>
                </Box>
            )}

            {/* Tracklist Section */}
            <Box>
                <Typography
                    variant="h5"
                    component="h2"
                    sx={{ fontWeight: 700, textTransform: "uppercase", mb: 3 }}
                >
                    Tracklist
                </Typography>

                {!hasSupporterAccess ? (
                    // Show subscription prompt for non-supporters
                    <Box sx={{ position: "relative" }}>
                        {/* Blurred Tracklist Preview */}
                        <Box
                            sx={{
                                filter: "blur(8px)",
                                pointerEvents: "none",
                                userSelect: "none",
                            }}
                        >
                            <TableContainer component={Paper}>
                                <Table>
                                    <TableHead>
                                        <TableRow>
                                            <TableCell sx={{ fontWeight: 700, textTransform: "uppercase" }}>
                                                #
                                            </TableCell>
                                            <TableCell sx={{ fontWeight: 700, textTransform: "uppercase" }}>
                                                Title
                                            </TableCell>
                                            <TableCell sx={{ fontWeight: 700, textTransform: "uppercase" }}>
                                                Artist
                                            </TableCell>
                                            <TableCell sx={{ fontWeight: 700, textTransform: "uppercase" }}>
                                                Album
                                            </TableCell>
                                            <TableCell sx={{ fontWeight: 700, textTransform: "uppercase" }}>
                                                Started
                                            </TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {[1, 2, 3, 4, 5, 6, 7, 8].map((idx) => (
                                            <TableRow key={idx}>
                                                <TableCell>{idx}</TableCell>
                                                <TableCell>Track Title {idx}</TableCell>
                                                <TableCell>Artist Name</TableCell>
                                                <TableCell>Album Name</TableCell>
                                                <TableCell>12:00 PM</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </TableContainer>
                        </Box>
                        
                        {/* Subscription Overlay */}
                        <Box
                            sx={{
                                position: "absolute",
                                top: "50%",
                                left: "50%",
                                transform: "translate(-50%, -50%)",
                                textAlign: "center",
                                zIndex: 10,
                                background: (theme) =>
                                    theme.palette.mode === "light"
                                        ? "rgba(255, 255, 255, 0.95)"
                                        : "rgba(33, 33, 52, 0.95)",
                                borderRadius: 4,
                                p: 4,
                                boxShadow: (theme) =>
                                    theme.palette.mode === "light"
                                        ? "0 8px 32px rgba(0, 0, 0, 0.12)"
                                        : "0 8px 32px rgba(0, 0, 0, 0.5)",
                                border: (theme) => `1px solid ${theme.palette.divider}`,
                                minWidth: { xs: "90%", sm: "400px" },
                            }}
                        >
                            <Typography
                                variant="h5"
                                sx={{
                                    fontWeight: 700,
                                    mb: 2,
                                    textTransform: "uppercase",
                                }}
                            >
                                🎵 Unlock Full Tracklists
                            </Typography>
                            <Typography
                                variant="body1"
                                color="text.secondary"
                                sx={{ mb: 3 }}
                            >
                                Become a supporter to access detailed tracklists for all episodes and enjoy exclusive perks!
                            </Typography>
                            <Button
                                variant="contained"
                                size="large"
                                onClick={() => navigate("/support")}
                                sx={{
                                    textTransform: "none",
                                    fontWeight: 600,
                                    px: 4,
                                    py: 1.5,
                                }}
                            >
                                Become a Supporter
                            </Button>
                        </Box>
                    </Box>
                ) : !hasTracklist ? (
                    <Alert severity="info">
                        No tracklist available for this episode.
                    </Alert>
                ) : (
                    <TableContainer component={Paper}>
                        <Table>
                            <TableHead>
                                <TableRow>
                                    <TableCell sx={{ fontWeight: 700, textTransform: "uppercase" }}>
                                        #
                                    </TableCell>
                                    <TableCell sx={{ fontWeight: 700, textTransform: "uppercase" }}>
                                        Title
                                    </TableCell>
                                    <TableCell sx={{ fontWeight: 700, textTransform: "uppercase" }}>
                                        Artist
                                    </TableCell>
                                    <TableCell sx={{ fontWeight: 700, textTransform: "uppercase" }}>
                                        Album
                                    </TableCell>
                                    <TableCell sx={{ fontWeight: 700, textTransform: "uppercase" }}>
                                        Started
                                    </TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {tracklistItems
                                    .sort((a: TracklistItem, b: TracklistItem) => 
                                        (a.Order || 0) - (b.Order || 0)
                                    )
                                    .map((item: TracklistItem, idx: number) => (
                                        <TableRow 
                                            key={item.id || idx}
                                            sx={{ 
                                                "&:hover": { 
                                                    backgroundColor: (theme) => 
                                                        theme.palette.mode === "light" 
                                                            ? "rgba(0, 0, 0, 0.04)" 
                                                            : "rgba(255, 255, 255, 0.08)" 
                                                } 
                                            }}
                                        >
                                            <TableCell sx={{ fontWeight: 500 }}>
                                                {item.Order || idx + 1}
                                            </TableCell>
                                            <TableCell sx={{ fontWeight: 600 }}>
                                                {item.Title || "N/A"}
                                            </TableCell>
                                            <TableCell>
                                                {item.Artist || "N/A"}
                                            </TableCell>
                                            <TableCell sx={{ color: "text.secondary" }}>
                                                {item.Album || "N/A"}
                                            </TableCell>
                                            <TableCell sx={{ color: "text.secondary" }}>
                                                {item.Started
                                                    ? new Date(item.Started).toLocaleTimeString(
                                                          "en-US",
                                                          {
                                                              hour: "numeric",
                                                              minute: "2-digit",
                                                          }
                                                      )
                                                    : "N/A"}
                                            </TableCell>
                                        </TableRow>
                                    ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                )}
            </Box>
        </Container>
    );
}

export default EpisodeDetailsPage;
