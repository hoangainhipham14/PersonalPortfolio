import { useEffect } from "react";
import { Link } from "react-router-dom";
import profile from "../data/profile";

const NotFound = () => {
    useEffect(() => {
        document.title = `Page not found · ${profile.name}`;
    }, []);

    return (
        <section className="section not-found flow">
            <p className="heading-1 accent">404</p>
            <h1 className="heading-2">Page not found</h1>
            <p>The page you're looking for doesn't exist or has moved.</p>
            <div className="button-row">
                <Link to="/" className="button button--primary">
                    Back to home
                </Link>
            </div>
        </section>
    );
};

export default NotFound;
