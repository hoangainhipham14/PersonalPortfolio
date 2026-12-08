import AikoPetMate from "../assets/images/AikoPetMate.png";
import type { Project } from "../types";

// Every project shown on the home page and at /project/:slug comes from here.
// The fields are documented on the Project type in src/types.ts.
// In architecture diagrams, keep labels under ~20 characters, subs under ~24
// and edge labels under ~10 so they fit.

const projects: Project[] = [
    // ---- Professional work (from CV) ---------------------------------------
    {
        slug: "ai-quotation-system",
        category: "work",
        title: "AI-Powered Quotation System",
        company: "Wavenet",
        summary:
            "An LLM-powered system that automates customer inquiry processing and quotation generation, reducing manual effort by 50%.",
        role: "Technical Lead",
        year: "2025 – Present",
        tech: ["React", "Node.js", "TypeScript", "LLM integration", "Prompt engineering"],
        image: null,
        coverLabel: "AI · Quotes",
        architecture: {
            layers: [
                [
                    {
                        id: "inquiries",
                        label: "Customer inquiries",
                        sub: "Incoming requests",
                        kind: "external",
                    },
                    { id: "web", label: "React web app", sub: "TypeScript", kind: "client" },
                ],
                [{ id: "api", label: "Node.js API", sub: "TypeScript", kind: "service" }],
                [{ id: "llm", label: "LLM API", sub: "Prompt-engineered", kind: "ai" }],
            ],
            edges: [
                { from: "inquiries", to: "api", label: "inquiries" },
                { from: "web", to: "api" },
                { from: "api", to: "llm", label: "prompts" },
            ],
        },
        overview: [
            "An internal system that turns incoming customer inquiries into quotations. Large language models extract the relevant information from each inquiry and drive quotation generation, so the team spends far less time on repetitive manual work.",
        ],
        challenge: [
            "Processing inquiries and preparing quotations by hand was slow and repetitive, and the amount of manual effort grew with every new inquiry.",
        ],
        solution: [
            "I drive the system's end-to-end development, from the React frontend to the Node.js and TypeScript backend, and integrate LLM APIs with prompt engineering to automate information extraction and quotation generation.",
        ],
        highlights: [
            "Reduced manual effort by 50%",
            "Led development end to end as Technical Lead",
            "LLM-based information extraction and workflow automation",
        ],
    },
    {
        slug: "ai-hr-management-system",
        category: "work",
        title: "AI-Powered HR Management System",
        company: "Wavenet",
        summary:
            "An HR platform with AI candidate–job matching, suitability analysis and scoring, built on an asynchronous processing pipeline.",
        role: "Technical Lead",
        year: "2025 – Present",
        tech: ["React", "NestJS", "PostgreSQL", "Redis", "BullMQ", "MinIO", "LLM integration"],
        image: null,
        coverLabel: "AI · HR",
        architecture: {
            layers: [
                [{ id: "web", label: "React web app", kind: "client" }],
                [{ id: "api", label: "NestJS API", sub: "TypeScript", kind: "service" }],
                [
                    { id: "db", label: "PostgreSQL", sub: "Application data", kind: "data" },
                    { id: "queue", label: "Redis + BullMQ", sub: "Job queue", kind: "data" },
                    { id: "files", label: "MinIO", sub: "File storage", kind: "data" },
                ],
                [
                    {
                        id: "workers",
                        label: "Background workers",
                        sub: "Async processing",
                        kind: "service",
                    },
                ],
                [{ id: "llm", label: "LLM API", sub: "Match · analyse · score", kind: "ai" }],
            ],
            edges: [
                { from: "web", to: "api" },
                { from: "api", to: "db" },
                { from: "api", to: "queue", label: "enqueue" },
                { from: "api", to: "files" },
                { from: "queue", to: "workers", label: "jobs" },
                { from: "workers", to: "llm" },
                { from: "workers", to: "db", label: "results" },
            ],
        },
        overview: [
            "An HR management system that uses AI to evaluate candidates: it extracts information from candidate data, matches candidates to jobs, analyses their suitability and scores them.",
        ],
        challenge: [
            "AI evaluation of candidates is slow and resource-intensive, so it can't run inside a normal request–response cycle without hurting the user experience.",
        ],
        solution: [
            "I oversee technical development and contribute hands-on. Heavy AI work runs asynchronously through BullMQ job queues backed by Redis, data lives in PostgreSQL, and files are stored in MinIO.",
        ],
        highlights: [
            "AI candidate–job matching, suitability analysis and scoring",
            "Asynchronous processing with BullMQ and Redis",
            "LLM-driven information extraction and candidate evaluation",
            "Technical oversight of a team of 5 developers",
        ],
    },
    {
        slug: "swoop-aero-operations-platform",
        category: "work",
        title: "Fleet & Operations Platform",
        company: "Swoop Aero",
        summary:
            "Fleet Management, Logistics and Operations web applications supporting mission-critical drone aviation operations.",
        role: "Software Engineer",
        year: "2022 – 2024",
        tech: ["React", "Node.js", "Express", "SQL", "AWS", "Slack API"],
        image: null,
        coverLabel: "Fleet · Ops",
        architecture: {
            layers: [
                [
                    {
                        id: "apps",
                        label: "React web apps",
                        sub: "Fleet · Logistics · Ops",
                        kind: "client",
                    },
                ],
                [
                    { id: "api", label: "Express API", sub: "Node.js", kind: "service" },
                    {
                        id: "aws",
                        label: "AWS services",
                        sub: "Drone & logistics data",
                        kind: "external",
                    },
                ],
                [
                    { id: "db", label: "SQL database", kind: "data" },
                    {
                        id: "cloudwatch",
                        label: "AWS CloudWatch",
                        sub: "Monitoring",
                        kind: "external",
                    },
                    { id: "reports", label: "Reporting tools", sub: "Automated", kind: "service" },
                ],
                [{ id: "slack", label: "Slack", sub: "Alerts & reports", kind: "external" }],
            ],
            edges: [
                { from: "apps", to: "api" },
                { from: "api", to: "db" },
                { from: "api", to: "cloudwatch", label: "logs" },
                { from: "aws", to: "reports" },
                { from: "reports", to: "slack", label: "Slack API" },
            ],
        },
        overview: [
            "Swoop Aero runs drone logistics operations. I designed and developed the web applications the team used to manage the fleet, coordinate logistics and run day-to-day operations.",
        ],
        challenge: [
            "Aviation operations are mission-critical: the team needed reliable tools and fast visibility of drone conditions and logistics issues to respond to incidents quickly.",
        ],
        solution: [
            "I built the applications with React, Node.js, Express and SQL, developed automated reporting tools that combine AWS services with the Slack API to surface drone and logistics status, and monitored production with AWS CloudWatch.",
        ],
        highlights: [
            "Designed and built Fleet Management, Logistics and Operations apps",
            "Automated reporting to Slack for rapid incident response",
            "Improved production reliability with AWS CloudWatch monitoring",
        ],
    },

    // ---- Personal & university projects -----------------------------------
    // TODO: the details below are placeholders based on project names only —
    // replace them with the real details of each project.
    {
        slug: "aiko-pet-mate",
        category: "personal",
        title: "Aiko Pet Mate",
        summary:
            "A companion app that helps pet owners keep track of care routines, health records and reminders in one place.",
        role: "Full stack developer",
        year: "2023",
        tech: ["React Native", "Node.js", "Express", "PostgreSQL", "AWS"],
        image: AikoPetMate,
        liveUrl: "",
        repoUrl: "",
        overview: [
            "Aiko Pet Mate brings everything a pet owner needs into a single app: feeding and medication schedules, vet visits, and a shared profile that the whole household can update.",
        ],
        challenge: [
            "Pet care information tends to be scattered across notes, calendars and paper records. The goal was to make the important things impossible to forget without overwhelming users with notifications.",
        ],
        solution: [
            "I designed the data model and REST API, built the mobile client, and set up the cloud infrastructure. Reminders are scheduled server-side so they stay reliable across devices.",
        ],
        highlights: [
            "Designed the database schema and REST API",
            "Built the cross-platform mobile client",
            "Deployed and monitored the backend on AWS",
        ],
    },
    {
        slug: "snacks-in-a-van",
        category: "personal",
        title: "Snacks in a Van",
        summary:
            "An ordering platform for a mobile food van: customers find a nearby van and order ahead, vendors manage incoming orders in real time.",
        role: "Full stack developer",
        year: "2021",
        tech: ["Node.js", "Express", "MongoDB", "Handlebars"],
        image: null,
        liveUrl: "",
        repoUrl: "",
        overview: [
            "Snacks in a Van is a two-sided web app with a customer ordering experience and a vendor dashboard for managing a van's status and order queue.",
        ],
        challenge: [
            "Customers and vendors need to see the same order state at the same time, and customers need to find the closest open van quickly on a phone.",
        ],
        solution: [
            "I built an Express + MongoDB backend with authenticated customer and vendor roles, a location-aware van search, and an order lifecycle that both sides can follow.",
        ],
        highlights: [
            "Separate customer and vendor authentication",
            "Location-based search for nearby vans",
            "Order status tracking from placed to collected",
        ],
    },
    {
        slug: "e-portfolio",
        category: "personal",
        title: "E-Portfolio",
        summary:
            "A platform where students create and share an online portfolio of their work, with customisable pages and privacy controls.",
        role: "Full stack developer",
        year: "2021",
        tech: ["React", "Node.js", "Express", "MongoDB"],
        image: null,
        liveUrl: "",
        repoUrl: "https://github.com/hoangainhipham14/Stage50Lockdown",
        overview: [
            "E-Portfolio lets users build a personal portfolio page, upload projects and choose what is public or private.",
        ],
        challenge: [
            "Users wanted flexibility in how their portfolio looked without needing to write any code, while keeping private items genuinely private.",
        ],
        solution: [
            "I worked across a React frontend and an Express API, implementing authentication, file uploads and per-item visibility settings.",
        ],
        highlights: [
            "User accounts with secure authentication",
            "Project uploads with public/private visibility",
            "Shareable public portfolio URLs",
        ],
    },
];

export const getProjectBySlug = (slug: string | undefined): Project | undefined =>
    projects.find((project) => project.slug === slug);

/** "2025 – Present · Wavenet · Technical Lead" line shown above project titles. */
export const projectMeta = (project: Project): string =>
    [project.year, project.company, project.role].filter(Boolean).join(" · ");

export default projects;
