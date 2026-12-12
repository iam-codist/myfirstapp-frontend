import { Bot, Layers, Shield } from "lucide-react";

export const products = [
    {
        name: "LaunchPad UI",
        badge: "Most Popular",
        description:
            "A production-ready React component kit and design system built for fast-moving product teams.",
        icon: Layers,
        featured: true,
        accent: "bg-lime-300 text-neutral-900",
    },
    {
        name: "FlowBot Studio",
        badge: "AI Suite",
        description:
            "No-code AI agent builder to automate customer onboarding, routing, and internal workflows.",
        icon: Bot,
        featured: false,
        accent: "bg-orange-200 text-neutral-900",
    },
    {
        name: "CloudGuard Monitor",
        badge: "DevOps",
        description:
            "Lightweight uptime monitoring, incident alerts, and AWS cost optimization in one dashboard.",
        icon: Shield,
        featured: false,
        accent: "bg-sky-200 text-neutral-900",
    },
];

export const productsContent = {
    demoLabel: "Request Demo",
    badge: "Built In-House",
    title: "Our Products",
    description: "Ready-to-use tools crafted from our experience shipping hundreds of digital products.",
};
