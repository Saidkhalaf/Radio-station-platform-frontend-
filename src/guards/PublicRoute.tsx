import {Navigate, Outlet} from "react-router";
import { Box, CircularProgress } from "@mui/material";
import {useAuth} from "../context/AuthContext";

function PublicRoute() {
    const {isAuthenticated, isLoading} = useAuth();

    if (isLoading) {
        return (
            <Box
                sx={{
                    minHeight: "60vh",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                }}
            >
                <CircularProgress size={28} />
            </Box>
        );
    }

    return isAuthenticated ? <Navigate to="/shows" replace/> : <Outlet/>;
}

export default PublicRoute;