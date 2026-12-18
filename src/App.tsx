import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import NotFound from "./pages/NotFound";
import MainLayout from "./layouts/MainLayout";
import ServiceDetails from "./pages/ServiceDetails";
import ServicesSection from "./components/ServicesSection";
import Login from "./pages/admin/Login";
import AdminLayout from "./layouts/AdminLayout";
import Dashboard from "./pages/admin/Dashboard";

import ProjectReview from "./pages/admin/ProjectReview";

const ProjectTeams = lazy(() => import("./pages/ProjectTeams"));
const ProjectDeck = lazy(() => import("./pages/ProjectDeck"));
const ProjectLeaderboard = lazy(() => import("./pages/ProjectLeaderboard"));
const StudentResults = lazy(() => import("./pages/StudentResults"));

function App() {
    return (
        <Routes>
            {/* Admin Routes */}
            <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<Dashboard />} />
                <Route path="project-review" element={<ProjectReview />} />
            </Route>
            {/* Main/Public Routes */}
            <Route path="/" element={<MainLayout />}>
                <Route index element={<Home />} />
                <Route path="services" element={<ServicesSection />} />
                <Route path="services/:slug" element={<ServiceDetails />} />
                <Route path="teams" element={
                    <Suspense fallback={<p role="status" className="p-8">Loading teams…</p>}>
                        <ProjectTeams />
                    </Suspense>
                } />
                <Route path="teams/:id" element={
                    <Suspense fallback={<p role="status" className="p-8">Loading project…</p>}>
                        <ProjectDeck />
                    </Suspense>
                } />
                <Route path="leaderboard" element={
                    <Suspense fallback={<p role="status" className="p-8">Loading leaderboard…</p>}>
                        <ProjectLeaderboard />
                    </Suspense>
                } />
                <Route path="results" element={
                    <Suspense fallback={<p role="status" className="p-8">Loading results…</p>}>
                        <StudentResults />
                    </Suspense>
                } />
                <Route path="about" element={<About />} />
                <Route path="*" element={<NotFound />} />
            </Route>
            {/* Login Routes */}
            <Route path="/admin/login" element={<Login />} />
        </Routes>
    );
}

export default App;
