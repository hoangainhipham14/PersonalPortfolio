import type { Education, Job, Language } from "../types";

// Work history, newest first.

const experience: Job[] = [
    {
        company: "Wavenet Vietnam",
        location: "Vietnam",
        role: "Technical Lead",
        start: "Jul 2025",
        end: "Present",
        points: [
            "Coordinate a team of 5 developers, overseeing task delegation, code reviews and application quality using Agile methodologies and Git.",
            "Drive end-to-end development of an AI-powered quotation system (React, Node.js, TypeScript, LLM integration) that automates inquiry processing and quotation generation, reducing manual effort by 50%.",
            "Oversee and contribute hands-on to an AI-powered HR management system (React, NestJS, PostgreSQL, Redis, BullMQ, MinIO) with asynchronous processing and AI candidate–job matching, suitability analysis and scoring.",
            "Implement AI capabilities using LLM APIs and prompt engineering to automate information extraction, candidate evaluation and workflow processing.",
        ],
    },
    {
        company: "Swoop Aero",
        location: "Australia",
        role: "Software Engineer",
        start: "Jun 2022",
        end: "Jul 2024",
        points: [
            "Designed and developed Fleet Management, Logistics and Operations web applications using React, Node.js, Express and SQL to support aviation operations.",
            "Developed automated reporting tools integrating AWS services and Slack APIs to monitor drone conditions and operational logistics, enabling rapid incident response.",
            "Monitored and troubleshot production issues using AWS CloudWatch, improving system reliability for mission-critical operations.",
        ],
    },
];

export const education: Education[] = [
    {
        school: "The University of Melbourne",
        degree: "Bachelor of Science in Computing and Software Systems",
        end: "Aug 2021",
    },
];

export const languages: Language[] = [
    { name: "English", detail: "IELTS 7.5 · PTE 90" },
    { name: "Japanese", detail: "JLPT N2" },
];

export default experience;
