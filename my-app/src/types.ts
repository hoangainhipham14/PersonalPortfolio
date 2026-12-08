import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";

// Shapes of the content in src/data. Editing data that doesn't match these
// types fails `npm run typecheck` (and the build) instead of breaking a page.

export interface Profile {
    name: string;
    role: string;
    location: string;
    tagline: string;
    bio: string[];
    email: string;
    github: string;
    linkedin: string;
    resumeUrl: string;
    /** Formspree-style endpoint; when empty the contact form opens the mail app. */
    formEndpoint: string;
    openToWork: boolean;
}

export interface SkillGroup {
    title: string;
    icon: IconDefinition;
    items: string[];
}

export interface Job {
    company: string;
    location?: string;
    role: string;
    start: string;
    end: string;
    points: string[];
}

export interface Education {
    school: string;
    degree: string;
    end: string;
}

export interface Language {
    name: string;
    detail: string;
}

/** Sets the node's colour and legend entry in architecture diagrams. */
export type NodeKind = "client" | "service" | "data" | "ai" | "external";

export interface ArchNode {
    id: string;
    label: string;
    sub?: string;
    kind: NodeKind;
}

export interface ArchEdge {
    from: string;
    to: string;
    label?: string;
}

export interface Architecture {
    /** Columns from left to right (rows from top to bottom on mobile). */
    layers: ArchNode[][];
    edges: ArchEdge[];
}

export type ProjectCategory = "work" | "personal";

export interface Project {
    /** URL id, e.g. /project/aiko-pet-mate */
    slug: string;
    category: ProjectCategory;
    title: string;
    /** Shown on work projects. */
    company?: string;
    summary: string;
    role: string;
    year: string;
    tech: string[];
    /** Imported image URL, or null to show a generated cover. */
    image: string | null;
    /** Short text for the generated cover (defaults to initials). */
    coverLabel?: string;
    liveUrl?: string;
    repoUrl?: string;
    overview: string[];
    challenge?: string[];
    solution?: string[];
    highlights: string[];
    architecture?: Architecture;
}
