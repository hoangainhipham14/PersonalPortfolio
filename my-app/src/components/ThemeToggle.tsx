import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMoon, faSun } from "@fortawesome/free-solid-svg-icons";

type Theme = "light" | "dark";

const STORAGE_KEY = "theme";

// matchMedia is missing in some environments (e.g. jsdom in tests).
const darkQuery = (): MediaQueryList | null =>
    typeof window.matchMedia === "function"
        ? window.matchMedia("(prefers-color-scheme: dark)")
        : null;

const readStored = (): Theme | null => {
    try {
        const value = localStorage.getItem(STORAGE_KEY);
        return value === "light" || value === "dark" ? value : null;
    } catch {
        return null;
    }
};

// Theme in effect right now: the visitor's saved choice, else the system setting.
const currentTheme = (): Theme => readStored() ?? (darkQuery()?.matches ? "dark" : "light");

const ThemeToggle = () => {
    const [theme, setTheme] = useState<Theme>(currentTheme);

    // Follow system changes until the visitor picks a theme themselves.
    useEffect(() => {
        const query = darkQuery();
        if (!query) return undefined;
        const onChange = (event: MediaQueryListEvent) => {
            if (!readStored()) setTheme(event.matches ? "dark" : "light");
        };
        query.addEventListener("change", onChange);
        return () => query.removeEventListener("change", onChange);
    }, []);

    const toggle = () => {
        const next: Theme = theme === "dark" ? "light" : "dark";
        setTheme(next);
        document.documentElement.dataset.theme = next;
        try {
            localStorage.setItem(STORAGE_KEY, next);
        } catch {
            // Storage unavailable (private mode): the choice lasts for this visit.
        }
    };

    const isDark = theme === "dark";
    return (
        <button
            type="button"
            className="theme-toggle"
            onClick={toggle}
            aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
            title={isDark ? "Light theme" : "Dark theme"}
        >
            <FontAwesomeIcon icon={isDark ? faSun : faMoon} />
        </button>
    );
};

export default ThemeToggle;
