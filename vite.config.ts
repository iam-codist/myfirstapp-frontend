import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, ".", "");
    const proxy = {
        "/api": env.BACKEND_URL || "http://localhost:8080",
    };

    return {
        plugins: [react(), tailwindcss()],
        server: { proxy },
        preview: { proxy },
    };
});
