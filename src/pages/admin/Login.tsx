import { useState } from "react";
import type { SubmitEvent } from "react";
import {
    ArrowLeft,
    Eye,
    EyeOff,
    LockKeyhole,
    Sparkles,
    Zap,
} from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";

export default function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const navigate = useNavigate();
    const [error, setError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const location = useLocation();
    const sessionExpired = location.state?.sessionExpired === true;

    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        setError("");
        setIsSubmitting(true);

        try {
            const csrfResponse = await fetch("/api/auth/csrf");

            if (!csrfResponse.ok) {
                throw new Error("Unable to prepare sign-in");
            }

            const csrf = await csrfResponse.json();
            const response = await fetch("/api/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    [csrf.headerName]: csrf.token,
                },
                body: JSON.stringify({ username, password }),
            });

            if (response.status === 204) {
                navigate("/admin", { replace: true });
            } else if (response.status === 401) {
                setError("Incorrect username or password.");
            } else if (response.status === 403) {
                setError("Admin sign-in was denied.");
            } else {
                setError("Unable to sign in right now. Please try again.");
            }
        } catch {
            setError("Unable to sign in right now. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <div className="relative min-h-screen overflow-hidden bg-[#FAF8F6] flex items-center justify-center p-6 dark:bg-neutral-950">
            {/* Subtle Background Rings (Echoes Hero & NotFound) */}
            <div className="absolute w-105 h-105 sm:w-140 sm:h-140 rounded-full border-28 border-white/80 dark:border-neutral-800/80 pointer-events-none" />
            <div className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full border-20 border-white/60 dark:border-neutral-800/60 pointer-events-none" />

            <div className="relative z-10 w-full max-w-md bg-white border border-neutral-200/70 rounded-4xl shadow-xl p-8 sm:p-10 dark:bg-neutral-900 dark:border-neutral-700/70">
                {/* Brand Lockup */}
                <div className="flex items-center justify-center gap-2.5 mb-6">
                    <div className="w-10 h-10 bg-neutral-900 text-white rounded-xl flex items-center justify-center shadow-sm">
                        <Zap className="w-5 h-5" />
                    </div>
                    <span className="text-xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
                        My First App
                    </span>
                </div>

                {/* Heading */}
                <div className="text-center space-y-2 mb-8">
                    <div className="inline-flex items-center gap-1.5 bg-[#FAF8F6] px-3 py-1 rounded-full border border-neutral-200/70 text-xs font-medium text-neutral-700 dark:bg-neutral-950 dark:border-neutral-700/70 dark:text-neutral-200">
                        <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                        <span>Admin Portal</span>
                    </div>
                    <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
                        Admin Login
                    </h1>
                    <p className="text-sm text-neutral-600 dark:text-neutral-300">
                        Sign in to manage your website
                    </p>
                </div>

                {sessionExpired && (
                    <p
                        role="alert"
                        className="mb-5 rounded-lg bg-amber-50 p-3 text-sm text-amber-900 dark:bg-amber-950 dark:text-amber-100"
                    >
                        Your session expired. Please sign in again.
                    </p>
                )}
                {/* Login Form */}
                <form onSubmit={handleSubmit} className="space-y-5">
                    {error && (
                        <p
                            role="alert"
                            className="rounded-lg bg-red-50 p-3 text-sm text-red-800 dark:bg-red-950 dark:text-red-200"
                        >
                            {error}
                        </p>
                    )}
                    <div className="space-y-1.5">
                        <label
                            htmlFor="username"
                            className="block text-xs font-medium text-neutral-700 dark:text-neutral-200"
                        >
                            Username
                        </label>
                        <input
                            id="username"
                            type="text"
                            value={username}
                            onChange={(event) =>
                                setUsername(event.target.value)
                            }
                            placeholder="Enter username"
                            autoComplete="username"
                            required
                            className="w-full bg-[#FAF8F6] border border-neutral-200 rounded-xl px-4 py-3 text-sm text-neutral-900 placeholder:text-neutral-600 dark:placeholder:text-neutral-400 outline-none focus:ring-2 focus:ring-neutral-900 transition-shadow dark:bg-neutral-950 dark:border-neutral-700 dark:text-neutral-100 dark:focus:ring-neutral-400"
                        />
                    </div>

                    <div className="space-y-1.5">
                        <label
                            htmlFor="password"
                            className="block text-xs font-medium text-neutral-700 dark:text-neutral-200"
                        >
                            Password
                        </label>
                        <div className="relative">
                            <input
                                id="password"
                                type={showPassword ? "text" : "password"}
                                value={password}
                                onChange={(event) =>
                                    setPassword(event.target.value)
                                }
                                placeholder="Enter password"
                                autoComplete="current-password"
                                required
                                className="w-full bg-[#FAF8F6] border border-neutral-200 rounded-xl px-4 py-3 pr-12 text-sm text-neutral-900 placeholder:text-neutral-600 dark:placeholder:text-neutral-400 outline-none focus:ring-2 focus:ring-neutral-900 transition-shadow dark:bg-neutral-950 dark:border-neutral-700 dark:text-neutral-100 dark:focus:ring-neutral-400"
                            />
                            <button
                                type="button"
                                aria-label={
                                    showPassword
                                        ? "Hide password"
                                        : "Show password"
                                }
                                onClick={() => setShowPassword((prev) => !prev)}
                                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-600 dark:text-neutral-400 hover:text-neutral-700 cursor-pointer transition-colors dark:hover:text-neutral-200"
                            >
                                {showPassword ? (
                                    <EyeOff className="w-4 h-4" />
                                ) : (
                                    <Eye className="w-4 h-4" />
                                )}
                            </button>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full flex items-center justify-center gap-2 bg-neutral-900 hover:bg-neutral-800 text-white py-3.5 rounded-xl text-sm font-medium shadow-md cursor-pointer transition-colors dark:bg-neutral-800 dark:hover:bg-neutral-700"
                    >
                        <LockKeyhole className="w-4 h-4" />
                        {isSubmitting ? "Signing in…" : "Sign in"}
                    </button>
                </form>

                {/* Back to Website */}
                <div className="mt-6 pt-6 border-t border-neutral-100 text-center dark:border-neutral-800">
                    <Link
                        to="/"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-600 hover:text-neutral-900 transition-colors dark:text-neutral-300 dark:hover:text-neutral-100"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Back to website
                    </Link>
                </div>
            </div>
        </div>
    );
}
