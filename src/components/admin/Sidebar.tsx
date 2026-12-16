import { Link, NavLink } from "react-router-dom";
import { Zap, Globe, ArrowUpRight } from "lucide-react";

import { adminNavigation } from "../../data/adminNavigation";

export default function Sidebar() {
    return (
        <aside className="w-14 shrink-0 sm:w-64 min-h-screen bg-white border-r border-neutral-200/70 flex flex-col dark:bg-neutral-900 dark:border-neutral-700/70">
            {/* Brand Logo */}

            <Link
                to="/admin"
                aria-label="Admin dashboard"
                className="flex items-center gap-3 px-2 h-20 sm:px-6 border-b border-neutral-100 dark:border-neutral-800"
            >
                <div className="w-10 h-10 bg-neutral-900 text-white rounded-xl flex items-center justify-center">
                    <Zap className="w-5 h-5" />
                </div>

                <div className="hidden sm:block">
                    <h2 className="font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
                        My First App
                    </h2>

                    <p className="text-xs text-neutral-600 dark:text-neutral-300">Admin Portal</p>
                </div>
            </Link>

            {/* Navigation */}

            <nav className="flex-1 p-1 sm:p-4 space-y-1.5">
                <p className="hidden sm:block px-3 py-4 text-xs font-medium uppercase tracking-wider text-neutral-600 dark:text-neutral-400">
                    Workspace
                </p>

                {adminNavigation.map((menu) => {
                    const Icon = menu.icon;

                    return (
                        <NavLink
                            key={menu.path}
                            to={menu.path}
                            aria-label={menu.label}
                            title={menu.label}
                            end={menu.path === "/admin"}
                            className={({ isActive }) =>
                                `flex items-center gap-3 px-3 py-3 sm:px-4 rounded-xl text-sm font-medium transition-colors ${
                                    isActive
                                        ? "bg-neutral-900 text-white dark:bg-neutral-700"
                                        : "text-neutral-600 hover:bg-[#FAF8F6] hover:text-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:hover:text-neutral-100"
                                }`
                            }
                        >
                            <Icon className="w-5 h-5 shrink-0" />

                            <span className="hidden sm:inline">{menu.label}</span>
                        </NavLink>
                    );
                })}
            </nav>

            {/* View Website */}

            <div className="p-1 sm:p-4 border-t border-neutral-100 dark:border-neutral-800">
                <Link
                    to="/"
                    aria-label="View website"
                    className="flex items-center gap-3 px-3 py-3 sm:px-4 rounded-xl text-sm font-medium text-neutral-600 hover:bg-[#FAF8F6] transition-colors dark:text-neutral-300 dark:hover:bg-neutral-800"
                >
                    <Globe className="w-5 h-5" />
                    <span className="hidden sm:inline">View Website</span>
                    <ArrowUpRight className="ml-auto hidden size-4 sm:block" />
                </Link>
            </div>

            {/* Admin Profile */}

            <div className="flex items-center gap-3 p-2 border-t sm:p-6 border-neutral-100 dark:border-neutral-800">
                <div className="w-10 h-10 rounded-full bg-[#FAF8F6] border border-neutral-200 flex items-center justify-center font-semibold dark:bg-neutral-950 dark:border-neutral-700">
                    A
                </div>

                <div className="hidden sm:block">
                    <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                        Admin
                    </p>

                    <p className="text-xs text-neutral-600 dark:text-neutral-300">Administrator</p>
                </div>
            </div>
        </aside>
    );
}
