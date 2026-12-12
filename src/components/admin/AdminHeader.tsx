import { ShieldCheck, UserRound } from "lucide-react";
import ThemeSelect from "../../theme/ThemeSelect";

export default function AdminHeader() {
    return (
        <header className="h-20 shrink-0 bg-white border-b border-neutral-200/70 px-8 flex items-center justify-between dark:bg-neutral-900 dark:border-neutral-700/70">
            {/* Page Information */}

            <div>
                <h2 className="text-lg font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
                    Admin Console
                </h2>

                <p className="text-xs text-neutral-600 dark:text-neutral-300">Website Management</p>
            </div>

            {/* Right Section */}

            <div className="flex items-center gap-5">
                <div className="flex items-center gap-1.5 bg-[#FAF8F6] border border-neutral-200/70 px-3 py-1.5 rounded-full dark:bg-neutral-950 dark:border-neutral-700/70">
                    <ShieldCheck className="w-4 h-4 text-amber-500" />

                    <span className="text-xs font-medium text-neutral-700 dark:text-neutral-200">
                        Admin Portal
                    </span>
                </div>

                <ThemeSelect />

                <div className="h-8 w-px bg-neutral-200 dark:bg-neutral-700" />

                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#FAF8F6] border border-neutral-200 flex items-center justify-center dark:bg-neutral-950 dark:border-neutral-700">
                        <UserRound className="w-5 h-5 text-neutral-600 dark:text-neutral-300" />
                    </div>

                    <div>
                        <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                            Admin
                        </p>

                        <p className="text-xs text-neutral-600 dark:text-neutral-300">
                            Administrator
                        </p>
                    </div>
                </div>
            </div>
        </header>
    );
}
