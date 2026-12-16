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

function App() {
    return (
        <Routes>
            {/* Admin Routes */}
            <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<Dashboard />} />
            </Route>
            {/* Main/Public Routes */}
            <Route path="/" element={<MainLayout />}>
                <Route index element={<Home />} />
                <Route path="services" element={<ServicesSection />} />
                <Route path="services/:slug" element={<ServiceDetails />} />
                <Route path="about" element={<About />} />
                <Route path="*" element={<NotFound />} />
            </Route>
            {/* Login Routes */}
            <Route path="/admin/login" element={<Login />} />
        </Routes>
    );
}

export default App;
