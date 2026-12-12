import { useLayoutEffect, useState, type ReactNode } from "react";
import { ThemeContext, type ThemePreference } from "./themeContext";

const STORAGE_KEY = "myfirstapp-theme";

export default function ThemeProvider({ children }: { children: ReactNode }) {
    const [preference, setPreference] = useState<ThemePreference>(() => {
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved === "light" || saved === "dark" ? saved : "system";
    });

    useLayoutEffect(() => {
        document.documentElement.dataset.theme = preference;
        localStorage.setItem(STORAGE_KEY, preference);
    }, [preference]);

    return (
        <ThemeContext.Provider value={{ preference, setPreference }}>
            {children}
        </ThemeContext.Provider>
    );
}