import type { Project } from "../types";

interface ProjectCoverProps {
    project: Project;
    className?: string;
}

// Shows the project's image, or a generated cover when there is none yet.
const ProjectCover = ({ project, className = "" }: ProjectCoverProps) => {
    if (project.image) {
        return (
            <img
                className={`project-cover ${className}`}
                src={project.image}
                alt={`Screenshot of ${project.title}`}
                loading="lazy"
            />
        );
    }

    const label =
        project.coverLabel ??
        project.title
            .split(/[\s-]+/)
            .filter((word) => /^[A-Z0-9]/.test(word))
            .map((word) => word[0])
            .join("")
            .slice(0, 3)
            .toUpperCase();

    return (
        <div className={`project-cover project-cover--placeholder ${className}`} aria-hidden="true">
            <span>{label}</span>
        </div>
    );
};

export default ProjectCover;
