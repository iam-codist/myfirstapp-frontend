import { useEffect, useState } from "react";
import { checkAdminSession } from "../services/adminAuth";

type SessionStatus = "checking" | "active" | "error" | "signed-out" | "expired";

export function useAdminSession() {
    const [status, setStatus] = useState<SessionStatus>("checking");
    const [deadline, setDeadline] = useState<number | null>(null);
    const [secondsLeft, setSecondsLeft] = useState(0);

    useEffect(() => {
        const controller = new AbortController();
        let confirmedSession = false;
        let timer: number | undefined;

        async function pollSession() {
            try {
                const session = await checkAdminSession(controller.signal);
                if (controller.signal.aborted) return;

                if (!session.active) {
                    setStatus(confirmedSession ? "expired" : "signed-out");
                    return;
                }

                const { remainingMs } = session;
                setDeadline(remainingMs === null ? null : performance.now() + remainingMs);
                setSecondsLeft(Math.ceil((remainingMs ?? 0) / 1000));

                confirmedSession = true;
                setStatus("active");
            } catch {
                if (controller.signal.aborted) return;
                setStatus("error");
            }

            timer = window.setTimeout(pollSession, 2000);
        }

        void pollSession();

        return () => {
            controller.abort();
            window.clearTimeout(timer);
        };
    }, []);

    useEffect(() => {
        if (deadline === null) return;

        const interval = window.setInterval(() => {
            const remainingMs = deadline - performance.now();
            setSecondsLeft(Math.max(0, Math.ceil(remainingMs / 1000)));
        }, 250);

        return () => window.clearInterval(interval);
    }, [deadline]);

    return { status, secondsLeft: deadline === null ? null : secondsLeft };
}
