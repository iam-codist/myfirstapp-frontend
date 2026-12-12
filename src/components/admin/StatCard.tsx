import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface StatCardProps {
    title: string;
    value: number | string;
    icon: LucideIcon;
    accent: string;
    path: string;
}

export default function StatCard({
    title,
    value,
    icon: Icon,
    accent,
    path,
}: StatCardProps) {
    return (
        <Link
            to={path}
            className="block bg-white border border-neutral-200/70 rounded-2xl p-6 hover:shadow-md transition-shadow dark:bg-neutral-900 dark:border-neutral-700/70"
        >
            <div className="flex items-center justify-between mb-5">
                <div className={`p-3 rounded-xl ${accent}`}>
                    <Icon className="w-5 h-5" />
                </div>

                <ArrowUpRight className="w-5 h-5 text-neutral-600 dark:text-neutral-400" />
            </div>

            <p className="text-sm text-neutral-600 dark:text-neutral-300">{title}</p>

            <h2 className="text-3xl font-bold tracking-tight text-neutral-900 mt-2 dark:text-neutral-100">
                {value}
            </h2>

            <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-3">View and manage</p>
        </Link>
    );
}
