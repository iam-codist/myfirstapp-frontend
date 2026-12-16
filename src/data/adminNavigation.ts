import {
    LayoutDashboard,
    Layers,
    Package,
    Briefcase,
    MessageSquare,
    Settings,
    Trophy,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

interface AdminMenu {
    label: string;
    path: string;
    icon: LucideIcon;
}

export const adminNavigation: AdminMenu[] = [
    {
        label: "Dashboard",
        path: "/admin",
        icon: LayoutDashboard,
    },
    {
        label: "Project Review",
        path: "/admin/project-review",
        icon: Trophy,
    },
    {
        label: "Services",
        path: "/admin/services",
        icon: Layers,
    },
    {
        label: "Products",
        path: "/admin/products",
        icon: Package,
    },
    {
        label: "Our Works",
        path: "/admin/works",
        icon: Briefcase,
    },
    {
        label: "Testimonials",
        path: "/admin/testimonials",
        icon: MessageSquare,
    },
    {
        label: "Site Settings",
        path: "/admin/settings",
        icon: Settings,
    },
];
