import { useEffect, useState, type ReactNode } from "react";
import { fetchServices, ServiceCatalogContext, type CatalogState } from "./serviceCatalog";

export default function ServiceCatalogProvider({ children }: { children: ReactNode }) {
    const [catalog, setCatalog] = useState<CatalogState>({
        services: [],
        status: "loading",
    });

    useEffect(() => {
        const controller = new AbortController();
        let retryTimer: number | undefined;
        let attempt = 0;
        const maxRetries = 6;

        function load() {
            const attemptController = new AbortController();
            const onAbort = () => attemptController.abort();
            controller.signal.addEventListener("abort", onAbort, { once: true });
            const timeoutId = window.setTimeout(() => attemptController.abort(), 12000);

            fetchServices(attemptController.signal)
                .then((services) => {
                    if (!controller.signal.aborted) {
                        setCatalog({ services, status: "ready" });
                    }
                })
                .catch(() => {
                    if (controller.signal.aborted) return;
                    if (attempt < maxRetries) {
                        attempt += 1;
                        retryTimer = window.setTimeout(load, Math.min(attempt * 3000, 8000));
                    } else {
                        setCatalog({ services: [], status: "error" });
                    }
                })
                .finally(() => {
                    window.clearTimeout(timeoutId);
                    controller.signal.removeEventListener("abort", onAbort);
                });
        }

        load();
        return () => {
            controller.abort();
            if (retryTimer !== undefined) {
                window.clearTimeout(retryTimer);
            }
        };
    }, []);

    return (
        <ServiceCatalogContext.Provider value={catalog}>
            {children}
        </ServiceCatalogContext.Provider>
    );
}
