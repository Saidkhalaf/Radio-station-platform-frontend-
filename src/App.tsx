// src/App.tsx
import {Navigate, Route, Routes} from "react-router";

import MainLayout from "./layouts/MainLayout";

import LandingPage from "./pages/LandingPage/LandingPage";
import LoginPage from "./pages/LoginPage/LoginPage";
import RegisterPage from "./pages/RegisterPage/RegisterPage";
import ShowsPage from "./pages/DashboardPage/ShowsPage.tsx";
import ProfilePage from "./pages/ProfilePage/ProfilePage";
import ShowDetailsPage from "./pages/ShowDetailsPage/ShowDetailsPage";
import EpisodeDetailsPage from "./pages/EpisodeDetailsPage/EpisodeDetailsPage";
import SupportPage from "./pages/SupportPage/SupportPage";

import PrivateRoute from "./guards/PrivateRoute";
import PublicRoute from "./guards/PublicRoute.tsx";

export default function App() {
    return (
        <Routes>
            <Route element={<MainLayout/>}>

                <Route element={<PublicRoute/>}>
                    <Route path="/" element={<LandingPage/>}/>
                    <Route path="/login" element={<LoginPage/>}/>
                    <Route path="/register" element={<RegisterPage/>}/>
                </Route>

                <Route element={<PrivateRoute/>}>
                    <Route path="/profile" element={<ProfilePage/>}/>
                    <Route path="/support" element={<SupportPage/>}/>
                </Route>

                <Route path="/shows" element={<ShowsPage/>}/>
                <Route path="/show/:id" element={<ShowDetailsPage/>}/>
                <Route
                    path="/show/:id/episode/:episodeId"
                    element={<EpisodeDetailsPage/>}
                />


            </Route>

            <Route path="*" element={<Navigate to="/" replace/>}/>
        </Routes>
    );
}