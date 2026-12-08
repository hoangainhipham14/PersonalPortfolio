import { faCode, faServer, faRobot, faCloud } from "@fortawesome/free-solid-svg-icons";
import type { SkillGroup } from "../types";

const skills: SkillGroup[] = [
    {
        title: "Frontend",
        icon: faCode,
        items: ["TypeScript", "React", "JavaScript", "HTML / CSS"],
    },
    {
        title: "Backend & Data",
        icon: faServer,
        items: ["Node.js", "Express", "NestJS", "SQL", "PostgreSQL", "Redis", "BullMQ"],
    },
    {
        title: "AI",
        icon: faRobot,
        items: ["LLM integration", "Prompt engineering", "AI-powered workflows"],
    },
    {
        title: "Cloud & Delivery",
        icon: faCloud,
        items: ["AWS", "CloudWatch", "Docker", "MinIO", "Git", "Agile"],
    },
];

export default skills;
