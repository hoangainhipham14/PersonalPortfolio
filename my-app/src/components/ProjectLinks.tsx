import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";
import type { Project } from "../types";

const external = { target: "_blank", rel: "noopener noreferrer" };

interface ProjectLinksProps {
    project: Pick<Project, "liveUrl" | "repoUrl">;
}

// "Live site" and "Source code" buttons; each is hidden when its URL is empty.
const ProjectLinks = ({ project }: ProjectLinksProps) => (
    <>
        {project.liveUrl && (
            <a href={project.liveUrl} className="button button--secondary" {...external}>
                <FontAwesomeIcon icon={faArrowUpRightFromSquare} /> Live site
            </a>
        )}
        {project.repoUrl && (
            <a href={project.repoUrl} className="button button--secondary" {...external}>
                <FontAwesomeIcon icon={faGithub} /> Source code
            </a>
        )}
    </>
);

export default ProjectLinks;
