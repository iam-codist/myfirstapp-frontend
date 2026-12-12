import { Layers, Package, Briefcase, MessageSquare } from "lucide-react";

import type { LucideIcon } from "lucide-react";

interface DashboardStat {
    title: string;
    icon: LucideIcon;
    accent: string;
    path: string;
}

export const dashboardStats: DashboardStat[] = [
    {
        title: "Total Services",
        icon: Layers,
        accent: "bg-blue-100 text-blue-600",
        path: "/admin/services",
    },
    {
        title: "Total Products",
        icon: Package,
        accent: "bg-amber-100 text-amber-600",
        path: "/admin/products",
    },
    {
        title: "Our Works",
        icon: Briefcase,
        accent: "bg-green-100 text-green-600",
        path: "/admin/works",
    },
    {
        title: "Testimonials",
        icon: MessageSquare,
        accent: "bg-purple-100 text-purple-600",
        path: "/admin/testimonials",
    },
];
