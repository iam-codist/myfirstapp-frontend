import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import ServiceCatalogProvider from "./services/ServiceCatalogProvider";
import { BrowserRouter } from "react-router-dom";
import ThemeProvider from "./theme/ThemeProvider.tsx";

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <ThemeProvider>
            <BrowserRouter>
                <ServiceCatalogProvider>
                    <App />
                </ServiceCatalogProvider>
            </BrowserRouter>
        </ThemeProvider>
    </StrictMode>,
);
