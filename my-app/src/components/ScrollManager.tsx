import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Scrolls to the #section in the URL after navigation (so "/#contact" works
// from any page) and scrolls to the top when moving to a new page.
const ScrollManager = () => {
    const { pathname, hash } = useLocation();

    useEffect(() => {
        if (hash) {
            const target = document.getElementById(decodeURIComponent(hash.slice(1)));
            if (target) {
                target.scrollIntoView();
                return;
            }
        }
        window.scrollTo(0, 0);
    }, [pathname, hash]);

    return null;
};

export default ScrollManager;
