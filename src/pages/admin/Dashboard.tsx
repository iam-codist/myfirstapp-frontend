import { Sparkles, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

import StatCard from "../../components/admin/StatCard";
import { dashboardStats } from "../../data/adminDashboard";
import { adminNavigation } from "../../data/adminNavigation";
import { useServiceCatalog } from "../../services/serviceCatalog";

export default function Dashboard() {
    const { services, status } = useServiceCatalog();
    return (
        <div className="space-y-8">
            {/* Page Heading */}

            <div className="space-y-3">
                <div className="inline-flex items-center gap-1.5 bg-white border border-neutral-200/70 px-3 py-1 rounded-full dark:bg-neutral-900 dark:border-neutral-700/70">
                    <Sparkles className="w-4 h-4 text-amber-500" />

                    <span className="text-xs font-medium text-neutral-700 dark:text-neutral-200">
                        Overview
                    </span>
                </div>

                <h1 className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
                    Dashboard
                </h1>

                <p className="text-sm text-neutral-600 dark:text-neutral-300">
                    Welcome back, Admin. Manage your website content.
                </p>
            </div>

            {/* Statistics */}

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
                {dashboardStats.map((stat) => (
                    <StatCard
                        key={stat.path}
                        title={stat.title}
                        icon={stat.icon}
                        accent={stat.accent}
                        path={stat.path}
                        value={
                            stat.path === "/admin/services" && status === "ready"
                                ? services.length
                                : "—"
                        }
                    />
                ))}
            </div>

            {/* Content Management */}

            <section className="bg-white border border-neutral-200/70 rounded-2xl p-6 dark:bg-neutral-900 dark:border-neutral-700/70">
                <h2 className="text-xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
                    Content Management
                </h2>

                <p className="text-sm text-neutral-600 mt-2 mb-6 dark:text-neutral-300">
                    Manage your website from a single place.
                </p>

                <div className="divide-y divide-neutral-100 dark:divide-neutral-800">
                    {adminNavigation
                        .filter((menu) => menu.path !== "/admin")
                        .map((menu) => {
                            const Icon = menu.icon;

                            return (
                                <Link
                                    key={menu.path}
                                    to={menu.path}
                                    className="flex items-center gap-4 py-4 hover:text-neutral-600 transition-colors dark:hover:text-neutral-300"
                                >
                                    <div className="bg-[#FAF8F6] p-3 rounded-xl dark:bg-neutral-950">
                                        <Icon className="w-5 h-5" />
                                    </div>

                                    <span className="text-sm font-medium">
                                        {menu.label}
                                    </span>

                                    <ChevronRight className="w-5 h-5 text-neutral-600 dark:text-neutral-400 ml-auto" />
                                </Link>
                            );
                        })}
                </div>
            </section>
        </div>
    );
}
