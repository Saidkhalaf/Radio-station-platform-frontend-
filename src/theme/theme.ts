// src/theme/theme.ts
import { createTheme } from "@mui/material/styles";

const sharedComponents = {
    MuiButton: {
        styleOverrides: {
            root: {
                borderRadius: 8,
                boxShadow: "none",
            },
            contained: {
                "&:hover": {
                    boxShadow: "none",
                },
            },
        },
    },

    MuiCard: {
        styleOverrides: {
            root: ({ theme }: any) => ({
                borderRadius: 14,
                border: `1px solid ${theme.palette.divider}`,
                boxShadow:
                    theme.palette.mode === "light"
                        ? "0 2px 10px rgba(33,33,52,0.06)"
                        : "0 2px 10px rgba(0,0,0,0.35)",
            }),
        },
    },

    MuiAppBar: {
        styleOverrides: {
            root: ({ theme }: any) => ({
                background: theme.palette.background.paper,
                color: theme.palette.text.primary,
                boxShadow: `0 1px 0 ${theme.palette.divider}`,
            }),
        },
    },

    MuiTextField: {
        defaultProps: {
            variant: "outlined" as const,
        },
    },
};

export const theme = createTheme({
    cssVariables: {
        colorSchemeSelector: "class",
    },
    colorSchemes: {
        light: {
            palette: {
                primary: {
                    main: "#4945ff",
                    light: "#7b79ff",
                    dark: "#271fe0",
                    contrastText: "#ffffff",
                },
                secondary: {
                    main: "#0c75af",
                    light: "#66b7f1",
                    dark: "#006096",
                    contrastText: "#ffffff",
                },
                success: {
                    main: "#328048",
                    light: "#5cb176",
                    dark: "#2f6846",
                    contrastText: "#ffffff",
                },
                warning: {
                    main: "#d9822f",
                    light: "#f29d41",
                    dark: "#be5d01",
                    contrastText: "#ffffff",
                },
                error: {
                    main: "#d02b20",
                    light: "#ee5e52",
                    dark: "#b72b1a",
                    contrastText: "#ffffff",
                },
                background: {
                    default: "#f6f6f9",
                    paper: "#ffffff",
                },
                text: {
                    primary: "#212134",
                    secondary: "#4a4a6a",
                },
                divider: "#dcdce4",
            },
        },

        dark: {
            palette: {
                primary: {
                    main: "#7b79ff",
                    light: "#a5a3ff",
                    dark: "#4945ff",
                    contrastText: "#ffffff",
                },
                secondary: {
                    main: "#66b7f1",
                    light: "#8fd0ff",
                    dark: "#0c75af",
                    contrastText: "#081a24",
                },
                success: {
                    main: "#5cb176",
                    light: "#7bc792",
                    dark: "#328048",
                    contrastText: "#08140d",
                },
                warning: {
                    main: "#f29d41",
                    light: "#ffb866",
                    dark: "#d9822f",
                    contrastText: "#1a1107",
                },
                error: {
                    main: "#ee5e52",
                    light: "#ff8a80",
                    dark: "#d02b20",
                    contrastText: "#1a0908",
                },
                background: {
                    default: "#181826",
                    paper: "#212134",
                },
                text: {
                    primary: "#ffffff",
                    secondary: "#a5a5ba",
                },
                divider: "#32324d",
            },
        },
    },
    shape: {
        borderRadius: 10,
    },
    typography: {
        fontFamily: `"Inter", "Roboto", "Helvetica", "Arial", sans-serif`,
        h1: { fontWeight: 700 },
        h2: { fontWeight: 700 },
        h3: { fontWeight: 700 },
        button: {
            textTransform: "none",
            fontWeight: 600,
        },
    },
    components: sharedComponents,
});