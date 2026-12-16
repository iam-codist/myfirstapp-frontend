import { Navigate, Outlet } from "react-router-dom";

import Sidebar from "../components/admin/Sidebar";
import AdminHeader from "../components/admin/AdminHeader";
import { useAdminSession } from "../hooks/useAdminSession";

export default function AdminLayout() {
    const { status, secondsLeft } = useAdminSession();

    if (status === "signed-out" || status === "expired") {
        return (
            <Navigate
                to="/admin/login"
                replace
                state={{ sessionExpired: status === "expired" }}
            />
        );
    }

    if (status !== "active") {
        return (
            <p role="status" className="p-8">
                {status === "checking"
                    ? "Checking your session…"
                    : "Unable to check your session. Retrying…"}
            </p>
        );
    }

    return (
        <div className="h-dvh flex overflow-hidden bg-[#FAF8F6] dark:bg-neutral-950">
            <Sidebar />

            <div className="flex-1 min-w-0 min-h-0 flex flex-col">
                <AdminHeader />

                <main className="flex-1 min-h-0 overflow-y-auto p-3 sm:p-8">
                    {secondsLeft !== null && (
                        <p className="mb-4 text-sm text-neutral-700 dark:text-neutral-200">
                            Session expires in{" "}
                            <span className="font-semibold tabular-nums">
                                {String(Math.floor(secondsLeft / 3600)).padStart(2, "0")}:
                                {String(Math.floor(secondsLeft / 60) % 60).padStart(2, "0")}:
                                {String(secondsLeft % 60).padStart(2, "0")}
                            </span>
                        </p>
                    )}
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
