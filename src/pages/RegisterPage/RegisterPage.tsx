import { useState, type FormEvent } from "react";
import { Link as RouterLink, useNavigate } from "react-router";
import {
    Alert,
    Box,
    Button,
    Card,
    CardContent,
    Container,
    Link,
    TextField,
    Typography,
} from "@mui/material";
import { useAuth } from "../../context/AuthContext";

type FormErrors = {
    username?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
};

function RegisterPage() {
    const navigate = useNavigate();
    const { register, isAuthenticated } = useAuth();

    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: "",
        confirmPassword: "",
        first_name: "",
        last_name: "",
        phone_number: "",
    });

    const [errors, setErrors] = useState<FormErrors>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [apiError, setApiError] = useState<string | null>(null);

    // Redirect if already authenticated
    if (isAuthenticated) {
        navigate("/dashboard", { replace: true });
        return null;
    }

    const validateForm = (): boolean => {
        const newErrors: FormErrors = {};

        // Username validation
        if (!formData.username.trim()) {
            newErrors.username = "Username is required";
        } else if (formData.username.length < 3) {
            newErrors.username = "Username must be at least 3 characters";
        }

        // Email validation
        if (!formData.email.trim()) {
            newErrors.email = "Email is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = "Please enter a valid email address";
        }

        // Password validation
        if (!formData.password) {
            newErrors.password = "Password is required";
        } else if (formData.password.length < 6) {
            newErrors.password = "Password must be at least 6 characters";
        }

        // Confirm password validation
        if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = "Passwords do not match";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData((prev) => ({ ...prev, [field]: e.target.value }));
        // Clear error for this field when user starts typing
        if (errors[field as keyof FormErrors]) {
            setErrors((prev) => ({ ...prev, [field]: undefined }));
        }
        // Clear API error when user makes changes
        if (apiError) setApiError(null);
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();

        if (!validateForm()) return;

        setIsSubmitting(true);
        setApiError(null);

        try {
            const { confirmPassword, ...registerData } = formData;
            
            // Only include optional fields if they have values
            const cleanData = {
                username: registerData.username,
                email: registerData.email,
                password: registerData.password,
                ...(registerData.first_name && { first_name: registerData.first_name }),
                ...(registerData.last_name && { last_name: registerData.last_name }),
                ...(registerData.phone_number && { phone_number: registerData.phone_number }),
            };

            await register(cleanData);
            navigate("/dashboard", { replace: true });
        } catch (error) {
            const message = error instanceof Error ? error.message : "Registration failed";
            setApiError(message);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Container maxWidth="sm" sx={{ py: 8 }}>
            <Card>
                <CardContent sx={{ p: 4 }}>
                    <Box sx={{ mb: 4, textAlign: "center" }}>
                        <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
                            Create Account
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            Join our radio station community
                        </Typography>
                    </Box>

                    {apiError && (
                        <Alert severity="error" sx={{ mb: 3 }}>
                            {apiError}
                        </Alert>
                    )}

                    <Box component="form" onSubmit={handleSubmit} noValidate>
                        <TextField
                            fullWidth
                            required
                            label="Username"
                            name="username"
                            autoComplete="username"
                            value={formData.username}
                            onChange={handleChange("username")}
                            error={Boolean(errors.username)}
                            helperText={errors.username}
                            disabled={isSubmitting}
                            sx={{ mb: 2 }}
                        />

                        <TextField
                            fullWidth
                            required
                            label="Email Address"
                            name="email"
                            type="email"
                            autoComplete="email"
                            value={formData.email}
                            onChange={handleChange("email")}
                            error={Boolean(errors.email)}
                            helperText={errors.email}
                            disabled={isSubmitting}
                            sx={{ mb: 2 }}
                        />

                        <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
                            <TextField
                                fullWidth
                                label="First Name"
                                name="first_name"
                                autoComplete="given-name"
                                value={formData.first_name}
                                onChange={handleChange("first_name")}
                                disabled={isSubmitting}
                            />
                            <TextField
                                fullWidth
                                label="Last Name"
                                name="last_name"
                                autoComplete="family-name"
                                value={formData.last_name}
                                onChange={handleChange("last_name")}
                                disabled={isSubmitting}
                            />
                        </Box>

                        <TextField
                            fullWidth
                            label="Phone Number"
                            name="phone_number"
                            type="tel"
                            autoComplete="tel"
                            value={formData.phone_number}
                            onChange={handleChange("phone_number")}
                            disabled={isSubmitting}
                            sx={{ mb: 2 }}
                        />

                        <TextField
                            fullWidth
                            required
                            label="Password"
                            name="password"
                            type="password"
                            autoComplete="new-password"
                            value={formData.password}
                            onChange={handleChange("password")}
                            error={Boolean(errors.password)}
                            helperText={errors.password}
                            disabled={isSubmitting}
                            sx={{ mb: 2 }}
                        />

                        <TextField
                            fullWidth
                            required
                            label="Confirm Password"
                            name="confirmPassword"
                            type="password"
                            autoComplete="new-password"
                            value={formData.confirmPassword}
                            onChange={handleChange("confirmPassword")}
                            error={Boolean(errors.confirmPassword)}
                            helperText={errors.confirmPassword}
                            disabled={isSubmitting}
                            sx={{ mb: 3 }}
                        />

                        <Button
                            type="submit"
                            fullWidth
                            variant="contained"
                            size="large"
                            disabled={isSubmitting}
                            sx={{ mb: 2 }}
                        >
                            {isSubmitting ? "Creating Account..." : "Sign Up"}
                        </Button>

                        <Box sx={{ textAlign: "center" }}>
                            <Typography variant="body2" color="text.secondary">
                                Already have an account?{" "}
                                <Link
                                    component={RouterLink}
                                    to="/login"
                                    sx={{ fontWeight: 600 }}
                                >
                                    Sign In
                                </Link>
                            </Typography>
                        </Box>
                    </Box>
                </CardContent>
            </Card>
        </Container>
    );
}

export default RegisterPage;