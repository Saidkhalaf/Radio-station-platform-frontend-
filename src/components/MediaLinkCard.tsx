import { Card, CardContent, Typography, Box } from "@mui/material";
import YouTubeIcon from "@mui/icons-material/YouTube";
import CloudIcon from "@mui/icons-material/Cloud";
import MusicNoteIcon from "@mui/icons-material/MusicNote";
import VideoLibraryIcon from "@mui/icons-material/VideoLibrary";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import type { MediaLink } from "../models/content";

interface MediaLinkCardProps {
    mediaLink: MediaLink;
}

const getIconAndColor = (type: string | null | undefined) => {
    switch (type?.toLowerCase()) {
        case "youtube":
            return { icon: <YouTubeIcon />, color: "#FF0000" };
        case "mixcloud":
            return { icon: <CloudIcon />, color: "#52AAD8" };
        case "soundcloud":
            return { icon: <CloudIcon />, color: "#FF5500" };
        case "vimeo":
            return { icon: <VideoLibraryIcon />, color: "#1AB7EA" };
        case "spotify":
            return { icon: <MusicNoteIcon />, color: "#1DB954" };
        default:
            return { icon: <OpenInNewIcon />, color: "#666" };
    }
};

export function MediaLinkCard({ mediaLink }: MediaLinkCardProps) {
    const { icon, color } = getIconAndColor(mediaLink.Type);
    const linkUrl = typeof mediaLink.url === "string" ? mediaLink.url : mediaLink.url?.url;
    const linkTitle =
        mediaLink.Title ||
        (typeof mediaLink.url === "string" ? null : mediaLink.url?.oembed?.title) ||
        "View Media";

    const handleClick = () => {
        if (linkUrl) {
            window.open(linkUrl, "_blank", "noopener,noreferrer");
        }
    };

    return (
        <Card
            sx={{
                minWidth: 200,
                maxWidth: 250,
                height: "100%",
                display: "flex",
                flexDirection: "column",
                transition: "transform 0.2s, box-shadow 0.2s",
                cursor: "pointer",
                "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: (theme) =>
                        theme.palette.mode === "light"
                            ? "0 8px 24px rgba(0, 0, 0, 0.15)"
                            : "0 8px 24px rgba(0, 0, 0, 0.5)",
                },
            }}
            onClick={handleClick}
        >
            <CardContent
                sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    textAlign: "center",
                    p: 2.5,
                    flexGrow: 1,
                }}
            >
                <Box
                    sx={{
                        width: 56,
                        height: 56,
                        borderRadius: "50%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        backgroundColor: color,
                        color: "white",
                        mb: 2,
                    }}
                >
                    {icon}
                </Box>

                <Typography
                    variant="subtitle2"
                    sx={{
                        fontWeight: 600,
                        textTransform: "uppercase",
                        fontSize: "0.75rem",
                        color: "text.secondary",
                        mb: 0.5,
                        letterSpacing: 0.5,
                    }}
                >
                    {mediaLink.Type || "Link"}
                </Typography>

                <Typography
                    variant="body2"
                    sx={{
                        fontWeight: 500,
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                        lineHeight: 1.4,
                    }}
                >
                    {linkTitle}
                </Typography>
            </CardContent>
        </Card>
    );
}
