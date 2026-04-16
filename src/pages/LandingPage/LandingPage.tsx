// src/pages/LandingPage/LandingPage.tsx
import { Link as RouterLink } from "react-router-dom";
import {
    Box,
    Button,
    Card,
    CardContent,
    Chip,
    Container,
    Stack,
    Typography,
    Grid,
    Paper,
} from "@mui/material";
import FavoriteRoundedIcon from "@mui/icons-material/FavoriteRounded";
import RadioRoundedIcon from "@mui/icons-material/RadioRounded";
import QueueMusicRoundedIcon from "@mui/icons-material/QueueMusicRounded";
import CalendarMonthRoundedIcon from "@mui/icons-material/CalendarMonthRounded";
import Diversity3RoundedIcon from "@mui/icons-material/Diversity3Rounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import VolunteerActivismRoundedIcon from "@mui/icons-material/VolunteerActivismRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import ExploreRoundedIcon from "@mui/icons-material/ExploreRounded";
import YouTubeIcon from "@mui/icons-material/YouTube";
import InstagramIcon from "@mui/icons-material/Instagram";
import CloudQueueRoundedIcon from "@mui/icons-material/CloudQueueRounded";

const highlights = [
    {
        icon: <RadioRoundedIcon />,
        title: "Discover the community",
        description:
            "Explore the people, shows, and creative projects connected to the Coming Soon radio space.",
    },
    {
        icon: <CalendarMonthRoundedIcon />,
        title: "Browse shows and schedules",
        description:
            "See upcoming shows, discover past episodes, and follow the creators behind the programming.",
    },
    {
        icon: <QueueMusicRoundedIcon />,
        title: "Unlock supporter tracklists",
        description:
            "Create an account to support the platform and access curated tracklists and show metadata from selected shows.",
    },
];

const supporterPerks = [
    "Create an account and support the platform in one place",
    "Access supporter-only tracklists and show metadata",
    "Stay connected to artists, shows, and creative programming",
    "Help sustain a community-driven cultural space",
];

const audienceCards = [
    {
        title: "For curious visitors",
        description:
            "Discover shows, learn about the community, and get closer to the projects happening around Coming Soon.",
        icon: <ExploreRoundedIcon fontSize="large" />,
    },
    {
        title: "For supporters",
        description:
            "Register to support the platform and unlock additional value through supporter-only tracklists and extra show details.",
        icon: <FavoriteRoundedIcon fontSize="large" />,
    },
    {
        title: "For the creative community",
        description:
            "Follow a platform centered around artists, radio creators, performers, and cultural initiatives.",
        icon: <Diversity3RoundedIcon fontSize="large" />,
    },
];

const steps = [
    "Create your account",
    "Explore shows and the community",
    "Support the platform",
    "Access supporter-only extras",
];

const socialLinks = [
    {
        label: "YouTube",
        href: "https://www.youtube.com/@coming-soon_space",
        icon: <YouTubeIcon />,
        color: "#ff0033",
        background: "rgba(255, 0, 51, 0.08)",
        hoverBackground: "rgba(255, 0, 51, 0.12)",
        borderColor: "#ff0033",
    },
    {
        label: "Mixcloud",
        href: "https://www.mixcloud.com/coming_soon/",
        icon: <CloudQueueRoundedIcon />,
        color: "#5000ff",
        background: "rgba(80, 0, 255, 0.08)",
        hoverBackground: "rgba(80, 0, 255, 0.12)",
        borderColor: "#5000ff",
    },
    {
        label: "Instagram",
        href: "https://www.instagram.com/comingsoon.space/",
        icon: <InstagramIcon />,
        color: "#ffffff",
        background:
            "linear-gradient(135deg, #f9ce34 0%, #ee2a7b 45%, #6228d7 100%)",
        hoverBackground:
            "linear-gradient(135deg, #f7c62b 0%, #e61e73 45%, #5821cf 100%)",
        borderColor: "transparent",
    },
];

function GradientOrb({
                         top,
                         left,
                         right,
                         bottom,
                         size,
                     }: {
    top?: number | string;
    left?: number | string;
    right?: number | string;
    bottom?: number | string;
    size: number;
}) {
    return (
        <Box
            sx={[
                {
                    position: "absolute",
                    top,
                    left,
                    right,
                    bottom,
                    width: size,
                    height: size,
                    borderRadius: "50%",
                    filter: "blur(70px)",
                    opacity: 0.14,
                    background:
                        "radial-gradient(circle, rgba(73,69,255,0.45) 0%, rgba(12,117,175,0.12) 55%, rgba(255,255,255,0) 100%)",
                    pointerEvents: "none",
                },
                (theme) =>
                    theme.applyStyles("dark", {
                        opacity: 0.24,
                        background:
                            "radial-gradient(circle, rgba(123,121,255,0.60) 0%, rgba(102,183,241,0.18) 55%, rgba(255,255,255,0) 100%)",
                    }),
            ]}
        />
    );
}

function SectionHeading({
                            eyebrow,
                            title,
                            subtitle,
                        }: {
    eyebrow: string;
    title: string;
    subtitle: string;
}) {
    return (
        <Box sx={{ mb: 5 }}>
            <Typography
                variant="overline"
                sx={{
                    color: "primary.main",
                    fontWeight: 800,
                    letterSpacing: 1.8,
                }}
            >
                {eyebrow}
            </Typography>

            <Typography
                variant="h3"
                sx={{
                    mt: 1,
                    fontWeight: 900,
                    lineHeight: 1.08,
                    fontSize: { xs: "2rem", md: "3rem" },
                    maxWidth: 820,
                    color: "text.primary",
                }}
            >
                {title}
            </Typography>

            <Typography
                variant="body1"
                sx={{
                    mt: 2,
                    color: "text.secondary",
                    maxWidth: 820,
                    lineHeight: 1.8,
                }}
            >
                {subtitle}
            </Typography>
        </Box>
    );
}

const registerLinkProps = {
    component: RouterLink,
    to: "/register",
};

function LandingPage() {
    return (
        <Box sx={{ bgcolor: "background.default", color: "text.primary", overflow: "hidden", width: "100%" }}>
            <Box
                sx={{
                    position: "relative",
                    width: "100%",
                    minHeight: "100vh",
                    display: "flex",
                    alignItems: "center",
                    bgcolor: "background.paper",
                }}
            >
                <GradientOrb top={60} right="-100px" size={320} />
                <GradientOrb bottom={40} left="-60px" size={280} />

                <Box
                    sx={{
                        position: "absolute",
                        inset: 0,
                        background: (theme) =>
                            theme.palette.mode === "dark"
                                ? "linear-gradient(90deg, rgba(88,101,242,0.08) 0%, rgba(88,101,242,0) 35%, rgba(255,255,255,0) 100%)"
                                : "linear-gradient(90deg, rgba(88,101,242,0.03) 0%, rgba(88,101,242,0) 35%, rgba(255,255,255,0) 100%)",
                    }}
                />

                <Container
                    maxWidth={false}
                    sx={{
                        position: "relative",
                        zIndex: 1,
                        px: { xs: 3, sm: 5, md: 8, lg: 12 },
                        py: { xs: 8, md: 10 },
                    }}
                >
                    <Grid container spacing={{ xs: 5, md: 8 }} alignItems="flex-start">
                        <Grid size={{ xs: 12, lg: 7 }}>
                            <Stack spacing={3.5}>
                                <Stack direction="row" spacing={1.2} useFlexGap flexWrap="wrap">
                                    <Chip
                                        label="Community Radio"
                                        sx={{
                                            bgcolor: "action.hover",
                                            color: "text.primary",
                                            borderRadius: 999,
                                        }}
                                    />
                                    <Chip
                                        label="Performance Space"
                                        sx={{
                                            bgcolor: "action.hover",
                                            color: "text.primary",
                                            borderRadius: 999,
                                        }}
                                    />
                                    <Chip
                                        label="Supporter Community"
                                        sx={{
                                            bgcolor: "action.hover",
                                            color: "text.primary",
                                            borderRadius: 999,
                                        }}
                                    />
                                </Stack>

                                <Typography
                                    variant="h1"
                                    sx={{
                                        fontWeight: 900,
                                        lineHeight: 1.02,
                                        fontSize: {
                                            xs: "2.5rem",
                                            sm: "3.2rem",
                                            md: "4.3rem",
                                            lg: "5.2rem",
                                        },
                                        maxWidth: 900,
                                        color: "text.primary",
                                    }}
                                >
                                    Discover the community behind{" "}
                                    <Box component="span" sx={{ color: "primary.main" }}>
                                        Coming Soon
                                    </Box>
                                </Typography>

                                <Typography
                                    variant="h5"
                                    sx={{
                                        color: "text.secondary",
                                        fontWeight: 400,
                                        maxWidth: 860,
                                        lineHeight: 1.65,
                                        fontSize: { xs: "1rem", md: "1.3rem" },
                                    }}
                                >
                                    Create an account to explore shows, follow the community, and
                                    support{" "}
                                    <Box
                                        component="a"
                                        href="https://coming-soon.space/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        sx={{ color: "primary.main", textDecoration: "none" }}
                                    >
                                        coming-soon.space
                                    </Box>
                                    . Supporters get access to curated tracklists and extra show
                                    metadata while helping sustain an independent cultural radio
                                    space.
                                </Typography>

                                <Stack
                                    direction={{ xs: "column", sm: "row" }}
                                    spacing={2}
                                    sx={{ pt: 1 }}
                                >
                                    <Button
                                        {...registerLinkProps}
                                        variant="contained"
                                        size="large"
                                        endIcon={<ArrowForwardRoundedIcon />}
                                        sx={{ px: 3.5, py: 1.4 }}
                                    >
                                        Register to Explore Shows
                                    </Button>

                                    <Button
                                        {...registerLinkProps}
                                        variant="outlined"
                                        size="large"
                                        startIcon={<VolunteerActivismRoundedIcon />}
                                        sx={{
                                            px: 3.5,
                                            py: 1.4,
                                        }}
                                    >
                                        Register to Support
                                    </Button>
                                </Stack>

                                <Stack
                                    direction={{ xs: "column", md: "row" }}
                                    spacing={{ xs: 1.2, md: 3 }}
                                    useFlexGap
                                    flexWrap="wrap"
                                    sx={{ pt: 1 }}
                                >
                                    {steps.map((step, index) => (
                                        <Stack
                                            key={step}
                                            direction="row"
                                            spacing={1.2}
                                            alignItems="center"
                                        >
                                            <Box
                                                sx={{
                                                    width: 28,
                                                    height: 28,
                                                    borderRadius: "50%",
                                                    bgcolor: "primary.main",
                                                    color: "primary.contrastText",
                                                    display: "grid",
                                                    placeItems: "center",
                                                    fontSize: 13,
                                                    fontWeight: 800,
                                                    flexShrink: 0,
                                                }}
                                            >
                                                {index + 1}
                                            </Box>
                                            <Typography sx={{ color: "text.secondary" }}>
                                                {step}
                                            </Typography>
                                        </Stack>
                                    ))}
                                </Stack>
                            </Stack>
                        </Grid>

                        <Grid size={{ xs: 12, lg: 5 }}>
                            <Stack spacing={2.5} sx={{ maxWidth: { xs: "100%", lg: 520 }, ml: { lg: "auto" } }}>
                                <Stack spacing={1.5}>
                                    <Typography
                                        variant="overline"
                                        sx={{
                                            color: "text.secondary",
                                            letterSpacing: 1.6,
                                            fontWeight: 800,
                                        }}
                                    >
                                        Follow Coming Soon
                                    </Typography>

                                    <Stack
                                        direction="row"
                                        spacing={1.5}
                                        useFlexGap
                                        flexWrap="wrap"
                                    >
                                        {socialLinks.map((socialLink) => (
                                            <Button
                                                key={socialLink.label}
                                                component="a"
                                                href={socialLink.href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                variant="outlined"
                                                startIcon={socialLink.icon}
                                                sx={{
                                                    borderRadius: 999,
                                                    px: 2.25,
                                                    py: 0.9,
                                                    color: socialLink.color,
                                                    borderColor: socialLink.borderColor,
                                                    bgcolor: socialLink.background,
                                                    background: socialLink.background,
                                                    "&:hover": {
                                                        borderColor: socialLink.borderColor,
                                                        bgcolor: socialLink.hoverBackground,
                                                        background: socialLink.hoverBackground,
                                                    },
                                                }}
                                            >
                                                {socialLink.label}
                                            </Button>
                                        ))}
                                    </Stack>
                                </Stack>

                                <Paper
                                    elevation={0}
                                    sx={{
                                        p: { xs: 3, md: 4 },
                                        borderRadius: 5,
                                        border: "1px solid",
                                        borderColor: "divider",
                                        bgcolor: "background.default",
                                    }}
                                >
                                    <Stack spacing={3}>
                                        <Typography variant="h4" fontWeight={900}>
                                            Why register first?
                                        </Typography>

                                        <Typography
                                            variant="body1"
                                            sx={{ color: "text.secondary", lineHeight: 1.8 }}
                                        >
                                            Every main action starts with creating an account. That way,
                                            visitors can become supporters, access exclusive content,
                                            and stay connected with the Coming Soon community in one
                                            place.
                                        </Typography>

                                        <Stack spacing={2}>
                                            {supporterPerks.map((perk) => (
                                                <Stack key={perk} direction="row" spacing={1.5} alignItems="flex-start">
                                                    <CheckCircleRoundedIcon color="primary" sx={{ mt: "2px" }} />
                                                    <Typography sx={{ color: "text.primary" }}>
                                                        {perk}
                                                    </Typography>
                                                </Stack>
                                            ))}
                                        </Stack>
                                    </Stack>
                                </Paper>
                            </Stack>
                        </Grid>
                    </Grid>
                </Container>
            </Box>

            <Container
                maxWidth={false}
                sx={{
                    px: { xs: 3, sm: 5, md: 8, lg: 12 },
                    py: { xs: 8, md: 10 },
                }}
            >
                <SectionHeading
                    eyebrow="Explore"
                    title="A welcoming entry point for visitors and supporters"
                    subtitle="This experience is designed for regular users. It helps visitors understand what Coming Soon is about, what they can discover here, and why creating an account is the first step for any meaningful action."
                />

                <Grid container spacing={3}>
                    {highlights.map((feature) => (
                        <Grid key={feature.title} size={{ xs: 12, md: 4 }}>
                            <Card
                                elevation={0}
                                sx={{
                                    height: "100%",
                                    borderRadius: 4,
                                    border: "1px solid",
                                    borderColor: "divider",
                                    bgcolor: "background.paper",
                                }}
                            >
                                <CardContent sx={{ p: 4 }}>
                                    <Stack spacing={2.2}>
                                        <Box sx={{ color: "primary.main" }}>{feature.icon}</Box>
                                        <Typography variant="h5" fontWeight={800}>
                                            {feature.title}
                                        </Typography>
                                        <Typography
                                            variant="body1"
                                            sx={{ color: "text.secondary", lineHeight: 1.7 }}
                                        >
                                            {feature.description}
                                        </Typography>
                                    </Stack>
                                </CardContent>
                            </Card>
                        </Grid>
                    ))}
                </Grid>
            </Container>

            <Box sx={{ bgcolor: "background.default", py: { xs: 8, md: 10 }, width: "100%" }}>
                <Container
                    maxWidth={false}
                    sx={{ px: { xs: 3, sm: 5, md: 8, lg: 12 } }}
                >
                    <SectionHeading
                        eyebrow="Community"
                        title="Built around artists, creators, supporters, and visitors"
                        subtitle="Coming Soon is a cultural space where people discover shows, follow creators, and support independent programming. The platform gives visitors a clear path to join that community by registering first."
                    />

                    <Grid container spacing={3}>
                        {audienceCards.map((card) => (
                            <Grid key={card.title} size={{ xs: 12, md: 4 }}>
                                <Card
                                    elevation={0}
                                    sx={{
                                        borderRadius: 4,
                                        bgcolor: "background.paper",
                                        border: "1px solid",
                                        borderColor: "divider",
                                        height: "100%",
                                    }}
                                >
                                    <CardContent sx={{ p: 4 }}>
                                        <Stack spacing={2.2}>
                                            <Box sx={{ color: "primary.main" }}>{card.icon}</Box>
                                            <Typography variant="h5" fontWeight={800}>
                                                {card.title}
                                            </Typography>
                                            <Typography
                                                variant="body1"
                                                sx={{ color: "text.secondary", lineHeight: 1.7 }}
                                            >
                                                {card.description}
                                            </Typography>
                                        </Stack>
                                    </CardContent>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                </Container>
            </Box>

            <Box
                sx={{
                    py: { xs: 8, md: 10 },
                    bgcolor: "background.paper",
                    width: "100%",
                }}
            >
                <Container
                    maxWidth={false}
                    sx={{ px: { xs: 3, sm: 5, md: 8, lg: 12 } }}
                >
                    <Grid container spacing={4} alignItems="center">
                        <Grid size={{ xs: 12, md: 8 }}>
                            <Stack spacing={2}>
                                <Typography variant="h3" fontWeight={900}>
                                    Start by creating your account
                                </Typography>
                                <Typography
                                    variant="body1"
                                    sx={{
                                        color: "text.secondary",
                                        maxWidth: 820,
                                        lineHeight: 1.8,
                                    }}
                                >
                                    Whether someone wants to explore more, become a supporter, or
                                    access exclusive tracklists and metadata, registration is the
                                    first step. Give visitors one clear journey and send every
                                    action through the register page.
                                </Typography>
                            </Stack>
                        </Grid>
                    </Grid>
                </Container>
            </Box>
        </Box>
    );
}

export default LandingPage;
