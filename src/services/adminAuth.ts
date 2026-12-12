interface CsrfToken {
    headerName: string;
    token: string;
}

export async function signInAdmin(username: string, password: string) {
    const csrfResponse = await fetch("/api/auth/csrf");
    if (!csrfResponse.ok) {
        throw new Error("Unable to prepare sign-in");
    }

    const csrf: CsrfToken = await csrfResponse.json();
    const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            [csrf.headerName]: csrf.token,
        },
        body: JSON.stringify({ username, password }),
    });

    switch (response.status) {
        case 204:
            return "signed-in";
        case 401:
            return "invalid-credentials";
        case 403:
            return "denied";
        default:
            throw new Error("Unable to sign in");
    }
}

export async function checkAdminSession(signal: AbortSignal) {
    const response = await fetch("/api/auth/me", {
        signal,
        cache: "no-store",
    });

    if (response.status === 401) {
        return { active: false } as const;
    }

    if (response.status !== 204) {
        throw new Error("Unable to check the admin session");
    }

    const remainingMs = Number(response.headers.get("X-Session-Remaining-Ms"));

    return {
        active: true,
        remainingMs: Number.isFinite(remainingMs) && remainingMs > 0 ? remainingMs : null,
    } as const;
}
