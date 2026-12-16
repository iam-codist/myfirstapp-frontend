import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ThemeSelect from "../theme/ThemeSelect";

function MainLayout() {
    return (
        <div className="site-layout min-h-screen flex flex-col">
            <Header />
            <main className="flex-1">
                <Outlet />
            </main>
            <Footer />
            <div data-site-chrome className="fixed bottom-4 right-4 z-50 sm:bottom-6 sm:right-6">
                <ThemeSelect floating />
            </div>
        </div>
    );
}

export default MainLayout;
