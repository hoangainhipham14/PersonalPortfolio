import { Link } from "react-router-dom";
import { NAV_LINKS } from "../data/navigation";
import profile from "../data/profile";
import SocialLinks from "./SocialLinks";

const Footer = () => (
    <footer className="site-footer">
        <div className="container site-footer__inner">
            <div>
                <p className="brand">{profile.name}</p>
                <p className="muted">{profile.role}</p>
            </div>
            <nav aria-label="Footer">
                <ul className="footer-nav">
                    {NAV_LINKS.map((link) => (
                        <li key={link.id}>
                            <Link to={`/#${link.id}`}>{link.label}</Link>
                        </li>
                    ))}
                </ul>
            </nav>
            <div className="site-footer__social">
                <SocialLinks />
                <p className="muted small">
                    © {new Date().getFullYear()} {profile.name}
                </p>
            </div>
        </div>
    </footer>
);

export default Footer;
