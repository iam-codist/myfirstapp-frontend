import { ChevronDown, ChevronUp, Zap } from "lucide-react";
import { Link, NavLink, useMatch } from "react-router-dom";
import { useState } from "react";
import { useServiceCatalog } from "../services/serviceCatalog";
import { site } from "../data/site";

export default function Header() {
    const { services } = useServiceCatalog();
    const [isOpen, setIsOpen] = useState(false);
    const isServicesActive = useMatch("/services/*");

    return (
        <header className="sticky top-0 z-50 bg-[#FAF8F6] pt-4 dark:bg-neutral-950">
            <div className="mx-3 flex max-w-4xl flex-wrap items-center justify-between gap-x-3 gap-y-2 rounded-2xl bg-neutral-900 px-3 py-2 text-white shadow-lg sm:flex-nowrap sm:gap-x-4 lg:mx-auto">
                {/* Brand */}
                <Link
                    to={site.home.to}
                    className="flex items-center gap-2 text-lg font-semibold tracking-tight text-white shrink-0"
                >
                    <Zap className="w-5 h-5" />
                    {site.name}
                </Link>

                {/* Navigation */}
                <nav className="order-last flex w-full items-center justify-center gap-5 border-t border-neutral-800 pt-2 text-sm sm:order-0 sm:w-auto sm:border-0 sm:pt-0">
                    <NavLink
                        to={site.home.to}
                        className={({ isActive }) =>
                            `transition-colors ${
                                isActive
                                    ? "text-white font-medium"
                                    : "text-neutral-300 hover:text-white"
                            }`
                        }
                    >
                        {site.home.label}
                    </NavLink>

                    {/* Services Dropdown */}
                    <div
                        className="relative"
                        onMouseEnter={() => setIsOpen(true)}
                        onMouseLeave={() => setIsOpen(false)}
                    >
                        <button
                            type="button"
                            aria-expanded={isOpen}
                            className={`flex items-center gap-1 cursor-pointer transition-colors ${
                                isServicesActive || isOpen
                                    ? "text-white font-medium"
                                    : "text-neutral-300 hover:text-white"
                            }`}
                        >
                            Services
                            {isOpen ? (
                                <ChevronUp className="w-3.5 h-3.5" />
                            ) : (
                                <ChevronDown className="w-3.5 h-3.5" />
                            )}
                        </button>

                        {isOpen && (
                            <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4">
                                <div className="w-60 bg-neutral-900 border border-neutral-800 rounded-xl shadow-xl p-1.5 dark:bg-neutral-800">
                                    {services.map((service) => (
                                        <Link
                                            key={service.id}
                                            to={`/services/${service.slug}`}
                                            onClick={() => setIsOpen(false)}
                                            className="block px-3 py-2.5 text-sm text-neutral-300 hover:text-white hover:bg-neutral-800 rounded-lg transition-colors"
                                        >
                                            {service.title}
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    <NavLink to="/teams" className={({ isActive }) => isActive ? "font-medium text-white" : "text-neutral-300 hover:text-white"}>
                        Teams
                    </NavLink>

                    <NavLink to="/results" className={({ isActive }) => isActive ? "font-medium text-white" : "text-neutral-300 hover:text-white"}>
                        Results
                    </NavLink>

                    <NavLink
                        to={site.about.to}
                        className={({ isActive }) =>
                            `transition-colors ${
                                isActive
                                    ? "text-white font-medium"
                                    : "text-neutral-300 hover:text-white"
                            }`
                        }
                    >
                        {site.about.label}
                    </NavLink>
                </nav>

                <div className="flex items-center gap-2">
                    <Link
                        to={site.contact.to}
                        className="shrink-0 rounded-xl bg-white px-3 py-2 text-sm font-medium text-neutral-900 transition-colors hover:bg-neutral-200 dark:bg-neutral-800 dark:text-neutral-100 dark:hover:bg-neutral-700"
                    >
                        {site.contact.label}
                    </Link>
                </div>
            </div>
        </header>
    );
}
