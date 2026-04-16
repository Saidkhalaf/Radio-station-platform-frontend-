import {
    Card,
    CardMedia,
    CardContent,
    Typography,
    CardActionArea,
} from "@mui/material";
import { useNavigate } from "react-router";
import type { Show } from "../models/content";

interface ShowCardProps {
    show: Show;
}

export function ShowCard({ show }: ShowCardProps) {
    const navigate = useNavigate();
    
    const formatDate = (date: string | null | undefined) => {
        if (!date) return "";
        try {
            return new Date(date).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
            }).toUpperCase();
        } catch {
            return "";
        }
    };

    const handleClick = () => {
        navigate(`/show/${show.documentId || show.id}`);
    };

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
                    height="300"
                    image={show.cover_image || "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Crect fill='%23ddd' width='400' height='300'/%3E%3Ctext fill='%23999' x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='18'%3ENo Image%3C/text%3E%3C/svg%3E"}
                    alt={show.title || "Show"}
                    sx={{
                        objectFit: "cover",
                    }}
                />
                <CardContent sx={{ flexGrow: 1, width: "100%", pt: 2, pb: 2 }}>
                <Typography
                    variant="h6"
                    component="h2"
                    gutterBottom
                    sx={{ fontWeight: 700, textTransform: "uppercase" }}
                >
                    {show.Title || show.title || "Untitled Show"}
                </Typography>
                
                {show.artists && (
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                        {show.artists}
                    </Typography>
                )}
                
                {(show.Start || show.start) && (
                    <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ fontSize: "0.875rem" }}
                    >
                        {formatDate(show.Start || show.start)}
                    </Typography>
                )}
            </CardContent>
            </CardActionArea>
        </Card>
    );
}
