import { Bot, Cloud, Globe, Layers, Smartphone, type LucideIcon } from "lucide-react";
import { createContext, useContext } from "react";

interface ServiceResponse {
    id: number;
    slug: string;
    title: string;
    description: string;
    features: string[];
    icon: string;
    accent: string;
}

type Service = Omit<ServiceResponse, "icon"> & { icon: LucideIcon };

export type CatalogState = {
    services: Service[];
    status: "loading" | "ready" | "error";
};

export const ServiceCatalogContext = createContext<CatalogState>({
    services: [],
    status: "loading",
});

export function useServiceCatalog() {
    return useContext(ServiceCatalogContext);
}

const icons = new Map<string, LucideIcon>([
    ["globe", Globe],
    ["smartphone", Smartphone],
    ["cloud", Cloud],
    ["bot", Bot],
]);

export async function fetchServices(signal: AbortSignal): Promise<Service[]> {
    const response = await fetch("/api/services", { signal });
    if (!response.ok) {
        throw new Error(`Services request failed with status ${response.status}`);
    }

    const services: ServiceResponse[] = await response.json();
    return services.map((service) => ({
        ...service,
        icon: icons.get(service.icon.trim().toLowerCase()) ?? Layers,
    }));
}
