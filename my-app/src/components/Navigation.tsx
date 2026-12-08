import { useState } from "react";
import { Link } from "react-router-dom";
import { NAV_LINKS } from "../data/navigation";
import profile from "../data/profile";
import ThemeToggle from "./ThemeToggle";

const Navigation = () => {
    const [open, setOpen] = useState(false);
    const close = () => setOpen(false);

    return (
        <header className="site-header">
            <div className="container site-header__inner">
                <Link to="/" className="brand" onClick={close}>
                    {profile.name}
                </Link>
                <div className="header-actions">
                    <nav
                        id="primary-nav"
                        aria-label="Primary"
                        className={`primary-nav ${open ? "is-open" : ""}`}
                    >
                        <ul className="nav-list">
                            {NAV_LINKS.map((link) => (
                                <li key={link.id}>
                                    <Link to={`/#${link.id}`} onClick={close}>
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                    <ThemeToggle />
                    <button
                        type="button"
                        className="nav-toggle"
                        aria-controls="primary-nav"
                        aria-expanded={open}
                        onClick={() => setOpen((value) => !value)}
                    >
                        <span className="sr-only">Menu</span>
                        <span className="nav-toggle__bar" aria-hidden="true" />
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Navigation;
