import { useState, type FormEvent } from "react";
import { useNavigate, Link as RouterLink, useLocation } from "react-router";
import {
    Box,
    Button,
    Card,
    CardContent,
    Container,
    TextField,
    Typography,
    Alert,
    Link,
    CircularProgress,
} from "@mui/material";
import { useAuth } from "../../context/AuthContext";

function LoginPage() {
    const navigate = useNavigate();
    const location = useLocation();
    const { login, isAuthenticated } = useAuth();

    const [identifier, setIdentifier] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    // Redirect if already authenticated
    if (isAuthenticated) {
        const from = (location.state as { from?: string })?.from || "/dashboard";
        navigate(from, { replace: true });
        return null;
    }

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setError("");

        if (!identifier || !password) {
            setError("Please enter your email/username and password");
            return;
        }

        setIsLoading(true);

        try {
            await login(identifier, password);
            const from = (location.state as { from?: string })?.from || "/dashboard";
            navigate(from, { replace: true });
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Invalid credentials. Please try again."
            );
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Container maxWidth="sm">
            <Box
                sx={{
                    minHeight: "80vh",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    py: 4,
                }}
            >
                <Card>
                    <CardContent sx={{ p: { xs: 3, sm: 4 } }}>
                        <Typography
                            variant="h4"
                            component="h1"
                            gutterBottom
                            align="center"
                            fontWeight={600}
                        >
                            Welcome Back
                        </Typography>
                        <Typography
                            variant="body2"
                            color="text.secondary"
                            align="center"
                            sx={{ mb: 4 }}
                        >
                            Sign in to your account to continue
                        </Typography>

                        {error && (
                            <Alert severity="error" sx={{ mb: 3 }}>
                                {error}
                            </Alert>
                        )}

                        <Box component="form" onSubmit={handleSubmit} noValidate>
                            <TextField
                                margin="normal"
                                required
                                fullWidth
                                id="identifier"
                                label="Email or Username"
                                name="identifier"
                                autoComplete="email"
                                autoFocus
                                value={identifier}
                                onChange={(e) => setIdentifier(e.target.value)}
                                disabled={isLoading}
                            />
                            <TextField
                                margin="normal"
                                required
                                fullWidth
                                name="password"
                                label="Password"
                                type="password"
                                id="password"
                                autoComplete="current-password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                disabled={isLoading}
                            />

                            <Button
                                type="submit"
                                fullWidth
                                variant="contained"
                                size="large"
                                disabled={isLoading}
                                sx={{ mt: 3, mb: 2 }}
                            >
                                {isLoading ? (
                                    <CircularProgress size={24} color="inherit" />
                                ) : (
                                    "Sign In"
                                )}
                            </Button>

                            <Box sx={{ textAlign: "center", mt: 2 }}>
                                <Typography variant="body2" color="text.secondary">
                                    Don't have an account?{" "}
                                    <Link
                                        component={RouterLink}
                                        to="/register"
                                        underline="hover"
                                    >
                                        Sign up
                                    </Link>
                                </Typography>
                            </Box>
                        </Box>
                    </CardContent>
                </Card>
            </Box>
        </Container>
    );
}

export default LoginPage;
