// src/components/ThemeToggle.tsx
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import Box from "@mui/material/Box";
import LightModeRoundedIcon from "@mui/icons-material/LightModeRounded";
import DarkModeRoundedIcon from "@mui/icons-material/DarkModeRounded";
import { useColorScheme } from "@mui/material/styles";

export default function ThemeToggle() {
    const { mode, setMode } = useColorScheme();

    if (!mode) return null;

    const isLight = mode === "light";

    return (
        <Tooltip title={isLight ? "Dark mode" : "Light mode"}>
            <Box
                sx={{
                    display: "flex",
                    alignItems: "center",
                }}
            >
                <IconButton
                    onClick={() => setMode(isLight ? "dark" : "light")}
                    aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
                    sx={{
                        color: "text.primary",
                        bgcolor: "background.paper",
                        border: "1px solid",
                        borderColor: "divider",
                        "&:hover": {
                            bgcolor: "action.hover",
                        },
                    }}
                >
                    {isLight ? <DarkModeRoundedIcon /> : <LightModeRoundedIcon />}
                </IconButton>
            </Box>
        </Tooltip>
    );
}