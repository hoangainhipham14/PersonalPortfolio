import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import profile from "../data/profile";

interface SocialLink {
    label: string;
    href: string;
    icon: IconDefinition;
    external?: boolean;
}

const LINKS: SocialLink[] = [
    { label: "GitHub", href: profile.github, icon: faGithub, external: true },
    { label: "LinkedIn", href: profile.linkedin, icon: faLinkedin, external: true },
    { label: "Email", href: `mailto:${profile.email}`, icon: faEnvelope },
];

const EXTERNAL = { target: "_blank", rel: "noopener noreferrer" };

const SocialLinks = ({ className = "" }: { className?: string }) => (
    <ul className={`social-links ${className}`} aria-label="Social links">
        {LINKS.filter((link) => link.href).map((link) => (
            <li key={link.label}>
                <a
                    className="icon-link"
                    href={link.href}
                    aria-label={link.label}
                    {...(link.external ? EXTERNAL : {})}
                >
                    <FontAwesomeIcon icon={link.icon} />
                </a>
            </li>
        ))}
    </ul>
);

export default SocialLinks;
