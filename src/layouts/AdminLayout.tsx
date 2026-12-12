import { useEffect, useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";

import Sidebar from "../components/admin/Sidebar";
import AdminHeader from "../components/admin/AdminHeader";

export default function AdminLayout() {
    const navigate = useNavigate();
    const [status, setStatus] = useState<"checking" | "active" | "error">(
        "checking",
    );

    const [deadline, setDeadline] = useState<number | null>(null);
    const [secondsLeft, setSecondsLeft] = useState(0);

    useEffect(() => {
        const controller = new AbortController();
        let confirmedSession = false;
        let timer: number | undefined;

        async function checkSession() {
            try {
                const response = await fetch("/api/auth/me", {
                    signal: controller.signal,
                    cache: "no-store",
                });

                if (controller.signal.aborted) return;

                if (response.status === 401) {
                    navigate("/admin/login", {
                        replace: true,
                        state: { sessionExpired: confirmedSession },
                    });
                    return;
                }

                if (response.status === 204) {
                    const remainingMs = Number(response.headers.get("X-Session-Remaining-Ms"));
                    if (Number.isFinite(remainingMs) && remainingMs > 0) {
                        setDeadline(performance.now() + remainingMs);
                        setSecondsLeft(Math.ceil(remainingMs / 1000));
                    } else {
                        setDeadline(null);
                    }

                    confirmedSession = true;
                    setStatus("active");
                } else {
                    setStatus("error");
                }
            } catch {
                if (controller.signal.aborted) return;
                setStatus("error");
            }

            timer = window.setTimeout(checkSession, 2000);
        }

        void checkSession();

        return () => {
            controller.abort();
            window.clearTimeout(timer);
        };
    }, [navigate]);

    useEffect(() => {
        if (deadline === null) return;

        const interval = window.setInterval(() => {
            const remainingMs = deadline - performance.now();
            setSecondsLeft(Math.max(0, Math.ceil(remainingMs / 1000)));
        }, 250);

        return () => window.clearInterval(interval);
    }, [deadline]);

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

                <main className="flex-1 min-h-0 overflow-y-auto p-8">
                    {deadline !== null && (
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
