// src/layouts/MainLayout.tsx
import { Outlet, Link, useLocation } from "react-router";
import { AppBar, Avatar, Box, Button, Container, Stack, Toolbar, Typography } from "@mui/material";

import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";
import DashboardRoundedIcon from "@mui/icons-material/DashboardRounded";
import PersonRoundedIcon from "@mui/icons-material/PersonRounded";
import VolunteerActivismRoundedIcon from "@mui/icons-material/VolunteerActivismRounded";
import YouTubeIcon from "@mui/icons-material/YouTube";
import InstagramIcon from "@mui/icons-material/Instagram";
import CloudQueueRoundedIcon from "@mui/icons-material/CloudQueueRounded";

import ThemeToggle from "../components/ThemeToggle";
import { useAuth } from "../context/AuthContext";
import logoImage from "../assets/logo.jpg";

type NavAction = {
    label: string;
    to?: string;
    onClick?: () => void;
    variant?: "text" | "outlined" | "contained";
    color?: "primary" | "secondary" | "error";
    icon?: React.ReactNode;
    hide?: boolean;
};

const socialLinks = [
    {
        label: "YouTube",
        href: "https://www.youtube.com/@coming-soon_space",
        icon: <YouTubeIcon fontSize="small" />,
        color: "#ff0033",
        background: "transparent",
    },
    {
        label: "Mixcloud",
        href: "https://www.mixcloud.com/coming_soon/",
        icon: <CloudQueueRoundedIcon fontSize="small" />,
        color: "#5000ff",
        background: "transparent",
    },
    {
        label: "Instagram",
        href: "https://www.instagram.com/comingsoon.space/",
        icon: <InstagramIcon fontSize="small" />,
        color: "#ffffff",
        background:
            "linear-gradient(135deg, #f9ce34 0%, #ee2a7b 45%, #6228d7 100%)",
    },
];

export default function MainLayout() {
    const { pathname } = useLocation();
    const { isAuthenticated, logout, user, loginAt } = useAuth();
    const homePath = isAuthenticated ? "/shows" : "/";
    const currentYear = new Date().getFullYear();

    const fullName = [user?.first_name, user?.last_name].filter(Boolean).join(" ").trim();
    const displayName = fullName || user?.username || "User";
    const greetingName = user?.first_name || user?.username || "there";
    const userInitials = displayName
        .split(" ")
        .map((word) => word.charAt(0))
        .join("")
        .slice(0, 2)
        .toUpperCase();

    const getTimeGreeting = (timestamp: number | null) => {
        if (!timestamp) return "Hello";

        const loginHour = new Date(timestamp).getHours();
        if (loginHour < 12) return "Good morning";
        if (loginHour < 18) return "Good afternoon";
        return "Good evening";
    };

    const greetingPrefix = getTimeGreeting(loginAt);

    const isLandingPage = pathname === "/";
    const isLoginPage = pathname === "/login";
    const isRegisterPage = pathname === "/register";

    const isShowsPage = pathname === "/shows";
    const isProfilePage = pathname === "/profile";
    const isSupportPage = pathname === "/support";

    const publicActions: NavAction[] = [
        {
            label: "Shows",
            to: "/shows",
            variant: isShowsPage ? "outlined" : "contained",
            icon: <DashboardRoundedIcon />,
            hide: false,
        },
        {
            label: "Register",
            to: "/register",
            variant: isRegisterPage ? "outlined" : "contained",
            hide: isAuthenticated,
        },
        {
            label: "Login",
            to: "/login",
            variant: isLoginPage ? "outlined" : "contained",
            hide: isAuthenticated,
        },
    ];

    const privateActions: NavAction[] = [
        {
            label: "Profile",
            to: "/profile",
            variant: isProfilePage ? "outlined" : "contained",
            icon: <PersonRoundedIcon />,
            hide: !isAuthenticated,
        },
        {
            label: "Support",
            to: "/support",
            variant: isSupportPage ? "outlined" : "contained",
            icon: <VolunteerActivismRoundedIcon />,
            hide: !isAuthenticated,
        },
        {
            label: "Logout",
            onClick: logout,
            variant: "contained",
            color: "error",
            icon: <LogoutRoundedIcon />,
            hide: !isAuthenticated,
        },
    ];

    const actions = [...publicActions, ...privateActions].filter(
        (navItem) => !navItem.hide
    );

    const footerLinks = isAuthenticated
        ? [
            { label: "Shows", to: "/shows" },
            { label: "Profile", to: "/profile" },
            { label: "Support", to: "/support" },
        ]
        : [
            { label: "Home", to: "/" },
            { label: "Register", to: "/register" },
            { label: "Login", to: "/login" },
            { label: "Shows", to: "/shows" },
        ];

    return (
        <Box
            sx={{
                minHeight: "100vh",
                bgcolor: "background.default",
                width: "100%",
                display: "flex",
                flexDirection: "column",
            }}
        >
            <AppBar
                position="sticky"
                color="transparent"
                elevation={0}
                sx={{
                    top: 0,
                    bgcolor: "background.paper",
                    borderBottom: "1px solid",
                    borderColor: "divider",
                    zIndex: 1100,
                }}
            >
                <Container maxWidth="lg">
                    <Toolbar
                        disableGutters
                        sx={{
                            minHeight: 72,
                            display: "flex",
                            justifyContent: "space-between",
                            gap: 2,
                        }}
                    >
                        <Box
                            component={Link}
                            to={homePath}
                            sx={{
                                textDecoration: "none",
                                color: "text.primary",
                                display: "flex",
                                alignItems: "center",
                                gap: 1.5,
                            }}
                        >
                            <Box
                                component="img"
                                src={logoImage}
                                alt="Radio Station Logo"
                                sx={{
                                    width: 50,
                                    height: 50,
                                    borderRadius: "50%",
                                    objectFit: "cover",
                                    border: "2px solid",
                                    borderColor: "divider",
                                }}
                            />

                            <Typography variant="h6" fontWeight={700}>
                                Radio Station
                            </Typography>
                        </Box>

                        <Box
                            sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: 1,
                                flexWrap: "wrap",
                                justifyContent: "flex-end",
                            }}
                        >
                            {actions.map((navItem) =>
                                navItem.to ? (
                                    <Button
                                        key={navItem.label}
                                        component={Link}
                                        to={navItem.to}
                                        variant={navItem.variant ?? "text"}
                                        color={navItem.color ?? "primary"}
                                        startIcon={navItem.icon}
                                        sx={{
                                            borderRadius: 999,
                                            px: 2.5,
                                        }}
                                    >
                                        {navItem.label}
                                    </Button>
                                ) : (
                                    <Button
                                        key={navItem.label}
                                        onClick={navItem.onClick}
                                        variant={navItem.variant ?? "text"}
                                        color={navItem.color ?? "primary"}
                                        startIcon={navItem.icon}
                                        sx={{
                                            borderRadius: 999,
                                            px: 2.5,
                                        }}
                                    >
                                        {navItem.label}
                                    </Button>
                                )
                            )}

                            <ThemeToggle />

                            {isAuthenticated && user && (
                                <Box
                                    sx={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 1,
                                        px: 1,
                                        py: 0.5,
                                        borderRadius: 999,
                                        border: "1px solid",
                                        borderColor: "divider",
                                        bgcolor: "background.default",
                                    }}
                                >
                                    <Avatar
                                        sx={{
                                            width: 32,
                                            height: 32,
                                            fontSize: 13,
                                            bgcolor: "primary.main",
                                        }}
                                    >
                                        {userInitials}
                                    </Avatar>
                                    <Box sx={{ display: { xs: "none", md: "block" }, lineHeight: 1.2 }}>
                                        <Typography variant="caption" color="text.secondary">
                                            {greetingPrefix}, {greetingName} 🙂
                                        </Typography>
                                        <Typography variant="body2" fontWeight={600}>
                                            {displayName}
                                        </Typography>
                                    </Box>
                                </Box>
                            )}
                        </Box>
                    </Toolbar>
                </Container>
            </AppBar>

            <Box sx={{ flex: 1, width: "100%" }}>
                {isLandingPage ? (
                    <Box sx={{ width: "100%" }}>
                        <Outlet />
                    </Box>
                ) : (
                    <Container maxWidth="lg" sx={{ py: 4 }}>
                        <Outlet />
                    </Container>
                )}
            </Box>

            <Box
                component="footer"
                sx={{
                    mt: "auto",
                    borderTop: "1px solid",
                    borderColor: "divider",
                    bgcolor: "background.paper",
                }}
            >
                <Container maxWidth="lg" sx={{ py: 2.5 }}>
                    <Stack
                        direction={{ xs: "column", md: "row" }}
                        spacing={{ xs: 1.5, md: 3 }}
                        justifyContent="space-between"
                        alignItems={{ xs: "flex-start", md: "center" }}
                    >
                        <Stack spacing={0.5} sx={{ maxWidth: 620 }}>
                            <Typography variant="body2" fontWeight={700}>
                                Radio Station
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                Discover shows, follow episodes, and unlock supporter extras for the Coming Soon community.
                            </Typography>
                        </Stack>

                        <Stack
                            spacing={1}
                            sx={{ alignItems: { xs: "flex-start", md: "flex-end" } }}
                        >
                            <Stack
                                direction="row"
                                spacing={2}
                                useFlexGap
                                flexWrap="wrap"
                                sx={{
                                    alignItems: "center",
                                    justifyContent: { md: "flex-end" },
                                }}
                            >
                                {footerLinks.map((link) => (
                                    <Typography
                                        key={link.to}
                                        component={Link}
                                        to={link.to}
                                        variant="body2"
                                        sx={{
                                            textDecoration: "none",
                                            color: "text.secondary",
                                            "&:hover": { color: "primary.main" },
                                        }}
                                    >
                                        {link.label}
                                    </Typography>
                                ))}
                                <Typography
                                    component="a"
                                    href="https://coming-soon.space/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    variant="body2"
                                    sx={{
                                        textDecoration: "none",
                                        color: "text.secondary",
                                        "&:hover": { color: "primary.main" },
                                    }}
                                >
                                    Coming Soon
                                </Typography>
                            </Stack>

                            <Stack
                                direction="row"
                                spacing={2}
                                useFlexGap
                                flexWrap="wrap"
                                sx={{
                                    alignItems: "center",
                                    justifyContent: { md: "flex-end" },
                                }}
                            >
                                {socialLinks.map((socialLink) => (
                                    <Typography
                                        key={socialLink.label}
                                        component="a"
                                        href={socialLink.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        variant="body2"
                                        sx={{
                                            textDecoration: "none",
                                            color: socialLink.color,
                                            display: "inline-flex",
                                            alignItems: "center",
                                            gap: 0.5,
                                            px: socialLink.label === "Instagram" ? 1 : 0,
                                            py: socialLink.label === "Instagram" ? 0.35 : 0,
                                            borderRadius: socialLink.label === "Instagram" ? 999 : 0,
                                            background: socialLink.background,
                                            "&:hover": { opacity: 0.8 },
                                        }}
                                    >
                                        {socialLink.icon}
                                        {socialLink.label}
                                    </Typography>
                                ))}
                                <Typography variant="body2" color="text.secondary">
                                    {currentYear}
                                </Typography>
                            </Stack>
                        </Stack>
                    </Stack>
                </Container>
            </Box>
        </Box>
    );
}