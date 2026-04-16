import { useState, type FormEvent } from "react";
import {
    Avatar,
    Box,
    Card,
    CardContent,
    Chip,
    Container,
    Divider,
    Grid,
    Typography,
    Button,
    TextField,
    Alert,
    CircularProgress,
    Collapse,
    IconButton,
} from "@mui/material";
import {
    Person,
    Email,
    Badge,
    VerifiedUser,
    Block,
    CalendarToday,
    Lock,
    ExpandMore,
    Phone,
} from "@mui/icons-material";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router";
import { changePassword } from "../../lib/strapiAuth";

function ProfilePage() {
    const { user, role, logout, token } = useAuth();
    const navigate = useNavigate();

    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [passwordError, setPasswordError] = useState("");
    const [passwordSuccess, setPasswordSuccess] = useState("");
    const [isChangingPassword, setIsChangingPassword] = useState(false);
    const [isPasswordFormOpen, setIsPasswordFormOpen] = useState(false);

    if (!user) {
        return null;
    }

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    const handlePasswordChange = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setPasswordError("");
        setPasswordSuccess("");

        if (!currentPassword || !newPassword || !confirmPassword) {
            setPasswordError("All fields are required");
            return;
        }

        if (newPassword !== confirmPassword) {
            setPasswordError("New passwords do not match");
            return;
        }

        if (newPassword.length < 6) {
            setPasswordError("New password must be at least 6 characters long");
            return;
        }

        if (!token) {
            setPasswordError("Authentication token not found");
            return;
        }

        setIsChangingPassword(true);

        try {
            await changePassword(currentPassword, newPassword, confirmPassword, token);
            setPasswordSuccess("Password changed successfully!");
            setCurrentPassword("");
            setNewPassword("");
            setConfirmPassword("");
        } catch (err) {
            setPasswordError(
                err instanceof Error ? err.message : "Failed to change password"
            );
        } finally {
            setIsChangingPassword(false);
        }
    };

    const getInitials = (username: string) => {
        return username.slice(0, 2).toUpperCase();
    };

    const getRoleColor = (roleName: string | undefined) => {
        const normalizedRole = roleName?.trim().toLowerCase();
        if (normalizedRole === "supporter" || normalizedRole === "radiohost") {
            return "success";
        }
        return "primary";
    };

    return (
        <Container maxWidth="md">
            <Box sx={{ py: 4 }}>
                {/* Page Header */}
                <Typography variant="h4" component="h1" gutterBottom fontWeight={600}>
                    My Profile
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
                    Manage your account information and preferences
                </Typography>

                {/* Profile Overview Card */}
                <Card sx={{ mb: 3 }}>
                    <CardContent sx={{ p: 4 }}>
                        <Box
                            sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: 3,
                                mb: 3,
                            }}
                        >
                            <Avatar
                                sx={{
                                    width: 80,
                                    height: 80,
                                    bgcolor: "primary.main",
                                    fontSize: 28,
                                    fontWeight: 600,
                                }}
                            >
                                {getInitials(user.username)}
                            </Avatar>
                            <Box sx={{ flex: 1 }}>
                                <Box
                                    sx={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 1,
                                        mb: 1,
                                    }}
                                >
                                    <Typography variant="h5" fontWeight={600}>
                                        {user.username}
                                    </Typography>
                                    {user.confirmed && (
                                        <Chip
                                            icon={<VerifiedUser />}
                                            label="Verified"
                                            size="small"
                                            color="success"
                                            variant="outlined"
                                        />
                                    )}
                                    {user.blocked && (
                                        <Chip
                                            icon={<Block />}
                                            label="Blocked"
                                            size="small"
                                            color="error"
                                            variant="outlined"
                                        />
                                    )}
                                </Box>
                                <Typography variant="body2" color="text.secondary">
                                    {user.email}
                                </Typography>
                                {role && (
                                    <Chip
                                        label={role}
                                        size="small"
                                        color={getRoleColor(user.role?.name)}
                                        sx={{ mt: 1 }}
                                    />
                                )}
                            </Box>
                        </Box>
                    </CardContent>
                </Card>

                {/* Account Details Card */}
                <Card sx={{ mb: 3 }}>
                    <CardContent sx={{ p: 4 }}>
                        <Typography variant="h6" gutterBottom fontWeight={600}>
                            Account Details
                        </Typography>
                        <Divider sx={{ mb: 3 }} />

                        <Grid container spacing={3}>
                            <Grid size={{ xs: 12, sm: 6 }}>
                                <Box
                                    sx={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 2,
                                    }}
                                >
                                    <Person color="action" />
                                    <Box>
                                        <Typography
                                            variant="caption"
                                            color="text.secondary"
                                            display="block"
                                        >
                                            First Name
                                        </Typography>
                                        <Typography variant="body1" fontWeight={500}>
                                            {user.first_name || "Not set"}
                                        </Typography>
                                    </Box>
                                </Box>
                            </Grid>

                            <Grid size={{ xs: 12, sm: 6 }}>
                                <Box
                                    sx={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 2,
                                    }}
                                >
                                    <Person color="action" />
                                    <Box>
                                        <Typography
                                            variant="caption"
                                            color="text.secondary"
                                            display="block"
                                        >
                                            Last Name
                                        </Typography>
                                        <Typography variant="body1" fontWeight={500}>
                                            {user.last_name || "Not set"}
                                        </Typography>
                                    </Box>
                                </Box>
                            </Grid>

                            <Grid size={{ xs: 12, sm: 6 }}>
                                <Box
                                    sx={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 2,
                                    }}
                                >
                                    <Phone color="action" />
                                    <Box>
                                        <Typography
                                            variant="caption"
                                            color="text.secondary"
                                            display="block"
                                        >
                                            Phone Number
                                        </Typography>
                                        <Typography variant="body1" fontWeight={500}>
                                            {user.phone_number || "Not set"}
                                        </Typography>
                                    </Box>
                                </Box>
                            </Grid>

                            <Grid size={{ xs: 12, sm: 6 }}>
                                <Box
                                    sx={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 2,
                                    }}
                                >
                                    <Person color="action" />
                                    <Box>
                                        <Typography
                                            variant="caption"
                                            color="text.secondary"
                                            display="block"
                                        >
                                            Username
                                        </Typography>
                                        <Typography variant="body1" fontWeight={500}>
                                            {user.username}
                                        </Typography>
                                    </Box>
                                </Box>
                            </Grid>

                            <Grid size={{ xs: 12, sm: 6 }}>
                                <Box
                                    sx={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 2,
                                    }}
                                >
                                    <Email color="action" />
                                    <Box>
                                        <Typography
                                            variant="caption"
                                            color="text.secondary"
                                            display="block"
                                        >
                                            Email Address
                                        </Typography>
                                        <Typography variant="body1" fontWeight={500}>
                                            {user.email}
                                        </Typography>
                                    </Box>
                                </Box>
                            </Grid>

                            <Grid size={{ xs: 12, sm: 6 }}>
                                <Box
                                    sx={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 2,
                                    }}
                                >
                                    <Badge color="action" />
                                    <Box>
                                        <Typography
                                            variant="caption"
                                            color="text.secondary"
                                            display="block"
                                        >
                                            User ID
                                        </Typography>
                                        <Typography variant="body1" fontWeight={500}>
                                            #{user.id}
                                        </Typography>
                                    </Box>
                                </Box>
                            </Grid>

                            <Grid size={{ xs: 12, sm: 6 }}>
                                <Box
                                    sx={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 2,
                                    }}
                                >
                                    <CalendarToday color="action" />
                                    <Box>
                                        <Typography
                                            variant="caption"
                                            color="text.secondary"
                                            display="block"
                                        >
                                            Account Status
                                        </Typography>
                                        <Typography variant="body1" fontWeight={500}>
                                            {user.confirmed ? "Active" : "Pending Verification"}
                                        </Typography>
                                    </Box>
                                </Box>
                            </Grid>
                        </Grid>
                    </CardContent>
                </Card>

                {/* Role Information Card */}
                {user.role && (
                    <Card sx={{ mb: 3 }}>
                        <CardContent sx={{ p: 4 }}>
                            <Typography variant="h6" gutterBottom fontWeight={600}>
                                Role Information
                            </Typography>
                            <Divider sx={{ mb: 3 }} />

                            <Grid container spacing={3}>
                                <Grid size={{ xs: 12, sm: 6 }}>
                                    <Typography
                                        variant="caption"
                                        color="text.secondary"
                                        display="block"
                                    >
                                        Role Name
                                    </Typography>
                                    <Typography variant="body1" fontWeight={500}>
                                        {user.role.name}
                                    </Typography>
                                </Grid>

                                {user.role.description && (
                                    <Grid size={{ xs: 12 }}>
                                        <Typography
                                            variant="caption"
                                            color="text.secondary"
                                            display="block"
                                        >
                                            Description
                                        </Typography>
                                        <Typography variant="body1" fontWeight={500}>
                                            {user.role.description}
                                        </Typography>
                                    </Grid>
                                )}

                                {user.role.type && (
                                    <Grid size={{ xs: 12, sm: 6 }}>
                                        <Typography
                                            variant="caption"
                                            color="text.secondary"
                                            display="block"
                                        >
                                            Role Type
                                        </Typography>
                                        <Typography variant="body1" fontWeight={500}>
                                            {user.role.type}
                                        </Typography>
                                    </Grid>
                                )}
                            </Grid>
                        </CardContent>
                    </Card>
                )}

                {/* Change Password Card */}
                <Card sx={{ mb: 3 }}>
                    <CardContent sx={{ p: 4 }}>
                        <Box 
                            sx={{ 
                                display: "flex", 
                                alignItems: "center", 
                                justifyContent: "space-between",
                                cursor: "pointer",
                            }}
                            onClick={() => setIsPasswordFormOpen(!isPasswordFormOpen)}
                        >
                            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                <Lock color="action" />
                                <Typography variant="h6" fontWeight={600}>
                                    Change Password
                                </Typography>
                            </Box>
                            <IconButton
                                sx={{
                                    transform: isPasswordFormOpen ? "rotate(180deg)" : "rotate(0deg)",
                                    transition: "transform 0.3s",
                                }}
                            >
                                <ExpandMore />
                            </IconButton>
                        </Box>
                        <Collapse in={isPasswordFormOpen}>
                            <Box sx={{ mt: 2 }}>
                                <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                                    Update your password to keep your account secure
                                </Typography>
                                <Divider sx={{ mb: 3 }} />

                                {passwordError && (
                                    <Alert severity="error" sx={{ mb: 3 }}>
                                        {passwordError}
                                    </Alert>
                                )}

                                {passwordSuccess && (
                                    <Alert severity="success" sx={{ mb: 3 }}>
                                        {passwordSuccess}
                                    </Alert>
                                )}

                                <Box component="form" onSubmit={handlePasswordChange} noValidate>
                                    <TextField
                                        margin="normal"
                                        required
                                        fullWidth
                                        name="currentPassword"
                                        label="Current Password"
                                        type="password"
                                        id="currentPassword"
                                        autoComplete="current-password"
                                        value={currentPassword}
                                        onChange={(e) => setCurrentPassword(e.target.value)}
                                        disabled={isChangingPassword}
                                    />
                                    <TextField
                                        margin="normal"
                                        required
                                        fullWidth
                                        name="newPassword"
                                        label="New Password"
                                        type="password"
                                        id="newPassword"
                                        autoComplete="new-password"
                                        value={newPassword}
                                        onChange={(e) => setNewPassword(e.target.value)}
                                        disabled={isChangingPassword}
                                        helperText="Must be at least 6 characters"
                                    />
                                    <TextField
                                        margin="normal"
                                        required
                                        fullWidth
                                        name="confirmPassword"
                                        label="Confirm New Password"
                                        type="password"
                                        id="confirmPassword"
                                        autoComplete="new-password"
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        disabled={isChangingPassword}
                                    />

                                    <Button
                                        type="submit"
                                        variant="contained"
                                        disabled={isChangingPassword}
                                        sx={{ mt: 2 }}
                                    >
                                        {isChangingPassword ? (
                                            <CircularProgress size={24} color="inherit" />
                                        ) : (
                                            "Change Password"
                                        )}
                                    </Button>
                                </Box>
                            </Box>
                        </Collapse>
                    </CardContent>
                </Card>

                {/* Actions */}
                <Box
                    sx={{
                        display: "flex",
                        gap: 2,
                        justifyContent: "flex-end",
                    }}
                >
                    <Button
                        variant="outlined"
                        color="error"
                        onClick={handleLogout}
                    >
                        Sign Out
                    </Button>
                </Box>
            </Box>
        </Container>
    );
}

export default ProfilePage;