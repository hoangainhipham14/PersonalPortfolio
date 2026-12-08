import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import {
    faArrowLeft,
    faBookOpen,
    faPuzzlePiece,
    faLightbulb,
    faDiagramProject,
} from "@fortawesome/free-solid-svg-icons";
import ArchitectureDiagram from "../components/ArchitectureDiagram";
import projects, { getProjectBySlug, projectMeta } from "../data/projects";
import profile from "../data/profile";
import ProjectCover from "../components/ProjectCover";
import ProjectLinks from "../components/ProjectLinks";
import TechList from "../components/TechList";
import NotFound from "./NotFound";

const SECTIONS: {
    key: "overview" | "challenge" | "solution";
    title: string;
    icon: IconDefinition;
}[] = [
    { key: "overview", title: "Overview", icon: faBookOpen },
    { key: "challenge", title: "The challenge", icon: faPuzzlePiece },
    { key: "solution", title: "The solution", icon: faLightbulb },
];

const ProjectPage = () => {
    const { slug } = useParams();
    const project = getProjectBySlug(slug);

    useEffect(() => {
        if (project) document.title = `${project.title} · ${profile.name}`;
    }, [project]);

    if (!project) return <NotFound />;

    const index = projects.indexOf(project);
    const next = projects[(index + 1) % projects.length];

    return (
        <article className="section case-study flow-large">
            <Link to="/#projects" className="back-link">
                <FontAwesomeIcon icon={faArrowLeft} /> All projects
            </Link>

            <header className="flow">
                <p className="muted small">{projectMeta(project)}</p>
                <h1 className="heading-1">{project.title}</h1>
                <p className="lead">{project.summary}</p>
                <TechList tech={project.tech} label="Tech stack" />
                {project.liveUrl || project.repoUrl ? (
                    <div className="button-row">
                        <ProjectLinks project={project} />
                    </div>
                ) : (
                    project.category === "work" && (
                        <p className="muted small">
                            Built at {project.company}. This is a proprietary product, so the source
                            code and screenshots are not public.
                        </p>
                    )
                )}
            </header>

            {project.image && <ProjectCover project={project} className="case-study__cover" />}

            {project.architecture && (
                <section className="flow" aria-labelledby="architecture-heading">
                    <h2 id="architecture-heading" className="heading-3 icon-heading">
                        <FontAwesomeIcon icon={faDiagramProject} className="accent" />
                        Architecture
                    </h2>
                    <ArchitectureDiagram
                        architecture={project.architecture}
                        title={project.title}
                    />
                </section>
            )}

            <div className="case-study__grid">
                <div className="flow-large">
                    {SECTIONS.map((section) => {
                        const paragraphs = project[section.key];
                        if (!paragraphs?.length) return null;
                        return (
                            <section key={section.key} className="flow">
                                <h2 className="heading-3 icon-heading">
                                    <FontAwesomeIcon icon={section.icon} className="accent" />
                                    {section.title}
                                </h2>
                                {paragraphs.map((paragraph) => (
                                    <p key={paragraph}>{paragraph}</p>
                                ))}
                            </section>
                        );
                    })}
                </div>
                <aside className="card flow case-study__aside" aria-label="Key contributions">
                    <h2 className="heading-4">Key contributions</h2>
                    <ul className="bullet-list">
                        {project.highlights.map((item) => (
                            <li key={item}>{item}</li>
                        ))}
                    </ul>
                </aside>
            </div>

            {next !== project && (
                <nav className="next-project" aria-label="Next project">
                    <span className="muted small">Next project</span>
                    <Link to={`/project/${next.slug}`} className="heading-3 link-plain">
                        {next.title} →
                    </Link>
                </nav>
            )}
        </article>
    );
};

export default ProjectPage;
