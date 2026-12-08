import { Link } from "react-router-dom";
import profile from "../data/profile";
import SocialLinks from "./SocialLinks";
import portrait from "../assets/images/Nhi.jpg";

const About = () => (
    <section id="about" className="section hero" aria-labelledby="about-heading">
        <div className="hero__image">
            <img src={portrait} alt={`Portrait of ${profile.name}`} width="400" height="400" />
        </div>
        <div className="hero__content flow">
            {profile.openToWork && (
                <p className="status-pill">
                    <span className="status-dot" aria-hidden="true" /> Open to new opportunities
                </p>
            )}
            <h1 id="about-heading" className="heading-1">
                Hi, I'm {profile.name}
            </h1>
            <p className="heading-3 accent">{profile.role}</p>
            <p className="lead">{profile.tagline}</p>
            {profile.bio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
            ))}
            <div className="button-row">
                <Link to="/#projects" className="button button--primary">
                    View my work
                </Link>
                <a
                    href={profile.resumeUrl}
                    className="button button--secondary"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Resume
                </a>
            </div>
            <SocialLinks />
        </div>
    </section>
);

export default About;
