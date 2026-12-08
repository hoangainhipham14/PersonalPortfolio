import { Link } from "react-router-dom";
import projects, { projectMeta } from "../data/projects";
import type { Project, ProjectCategory } from "../types";
import ProjectCover from "./ProjectCover";
import ProjectLinks from "./ProjectLinks";
import TechList from "./TechList";

const GROUPS: { category: ProjectCategory; title: string }[] = [
    { category: "work", title: "Professional work" },
    { category: "personal", title: "Personal & university projects" },
];

const ProjectCard = ({ project }: { project: Project }) => (
    <article className="project-card">
        <Link
            to={`/project/${project.slug}`}
            className="project-card__media"
            tabIndex={-1}
            aria-hidden="true"
        >
            <ProjectCover project={project} />
        </Link>
        <div className="project-card__body flow">
            <p className="muted small">{projectMeta(project)}</p>
            <h4 className="heading-3">
                <Link to={`/project/${project.slug}`} className="link-plain">
                    {project.title}
                </Link>
            </h4>
            <p>{project.summary}</p>
            <TechList tech={project.tech} label={`${project.title} tech stack`} />
            <div className="button-row">
                <Link
                    to={`/project/${project.slug}`}
                    className="button button--primary"
                    aria-label={`Case study: ${project.title}`}
                >
                    Case study
                </Link>
                <ProjectLinks project={project} />
            </div>
        </div>
    </article>
);

const Projects = () => (
    <section id="projects" className="section flow-large" aria-labelledby="projects-heading">
        <h2 id="projects-heading" className="heading-2">
            Projects
        </h2>
        {GROUPS.map((group) => {
            const items = projects.filter((p) => p.category === group.category);
            if (items.length === 0) return null;
            return (
                <div key={group.category} className="flow">
                    <h3 className="heading-4 muted">{group.title}</h3>
                    <div className="project-list">
                        {items.map((project) => (
                            <ProjectCard key={project.slug} project={project} />
                        ))}
                    </div>
                </div>
            );
        })}
    </section>
);

export default Projects;
