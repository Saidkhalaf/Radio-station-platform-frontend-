import {
    Card,
    CardMedia,
    CardContent,
    Typography,
    CardActionArea,
    Chip,
    Box,
} from "@mui/material";
import { useNavigate } from "react-router";
import type { Episode } from "../models/content";

interface EpisodeCardProps {
    episode: Episode;
    showId: string;
    showTrackCount?: boolean; // Whether to show track count (for supporters)
}

export function EpisodeCard({ episode, showId, showTrackCount = true }: EpisodeCardProps) {
    const navigate = useNavigate();
    
    const formatDateTime = (date: string | null | undefined) => {
        if (!date) return "Date TBA";
        try {
            return new Date(date).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
            }).toUpperCase();
        } catch {
            return "Date TBA";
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

    const handleClick = () => {
        navigate(`/show/${showId}/episode/${episode.documentId || episode.id}`);
    };

    const tracklistItems = episode.track_id?.tracklist_items || [];
    const hasTracklist = tracklistItems.length > 0;
    const duration = formatDuration(episode.StartTime, episode.EndTime);

    return (
        <Card
            sx={{
                height: "100%",
                display: "flex",
                flexDirection: "column",
                transition: "transform 0.2s",
                "&:hover": {
                    transform: "translateY(-4px)",
                    cursor: "pointer",
                },
            }}
        >
            <CardActionArea onClick={handleClick} sx={{ flexGrow: 1, display: "flex", flexDirection: "column", alignItems: "stretch" }}>
                <CardMedia
                    component="img"
                    height="200"
                    image={episode.cover_image || "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='200'%3E%3Crect fill='%23ddd' width='400' height='200'/%3E%3Ctext fill='%23999' x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='18'%3ENo Image%3C/text%3E%3C/svg%3E"}
                    alt={episode.Title || "Episode"}
                    sx={{
                        objectFit: "cover",
                    }}
                />
                <CardContent sx={{ flexGrow: 1, width: "100%", pt: 2, pb: 2 }}>
                    <Typography
                        variant="h6"
                        component="h3"
                        gutterBottom
                        sx={{ 
                            fontWeight: 700, 
                            textTransform: "uppercase",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            display: "-webkit-box",
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: "vertical",
                        }}
                    >
                        {episode.Title || "Untitled Episode"}
                    </Typography>
                    
                    <Typography 
                        variant="body2" 
                        color="text.secondary" 
                        gutterBottom
                        sx={{ fontSize: "0.875rem" }}
                    >
                        {formatDateTime(episode.StartTime)}
                    </Typography>

                    <Box sx={{ display: "flex", gap: 1, mt: 1.5, flexWrap: "wrap" }}>
                        {duration && (
                            <Chip 
                                label={duration} 
                                size="small" 
                                variant="outlined"
                            />
                        )}
                        {showTrackCount && hasTracklist && (
                            <Chip 
                                label={`${tracklistItems.length} tracks`} 
                                size="small" 
                                color="primary"
                            />
                        )}
                    </Box>
                </CardContent>
            </CardActionArea>
        </Card>
    );
}
