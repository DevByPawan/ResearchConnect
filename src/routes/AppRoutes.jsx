import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "../pages/Dashboard/Dashboard";
import Profile from "../pages/Profile/Profile";
import Publications from "../pages/Publications/Publications";
import Projects from "../pages/Projects/Projects";
import Collaborations from "../pages/Collaborations/Collaborations";
import Messages from "../pages/Messages/Messages";
import Notifications from "../pages/Notifications/Notifications";
import Settings from "../pages/Settings/Settings";

const AppRoutes = () => {
    return (
        <BrowserRouter>

            <Routes>

                <Route path="/" element={<Dashboard />} />

                <Route path="/profile" element={<Profile />} />

                <Route
                    path="/publications"
                    element={<Publications />}
                />

                <Route
                    path="/projects"
                    element={<Projects />}
                />

                <Route
                    path="/collaborations"
                    element={<Collaborations />}
                />

                <Route
                    path="/messages"
                    element={<Messages />}
                />

                <Route
                    path="/notifications"
                    element={<Notifications />}
                />

                <Route
                    path="/settings"
                    element={<Settings />}
                />

            </Routes>

        </BrowserRouter>
    );
};

export default AppRoutes;