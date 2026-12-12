import { useEffect, useState, type ReactNode } from "react";
import { fetchServices, ServiceCatalogContext, type CatalogState } from "./serviceCatalog";

export default function ServiceCatalogProvider({ children }: { children: ReactNode }) {
    const [catalog, setCatalog] = useState<CatalogState>({
        services: [],
        status: "loading",
    });

    useEffect(() => {
        const controller = new AbortController();
        fetchServices(controller.signal)
            .then((services) => {
                if (!controller.signal.aborted) {
                    setCatalog({ services, status: "ready" });
                }
            })
            .catch(() => {
                if (!controller.signal.aborted) {
                    setCatalog({ services: [], status: "error" });
                }
            });
        return () => controller.abort();
    }, []);

    return (
        <ServiceCatalogContext.Provider value={catalog}>
            {children}
        </ServiceCatalogContext.Provider>
    );
}
