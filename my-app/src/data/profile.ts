import type { Profile } from "../types";

// Personal details used across the site.

const profile: Profile = {
    name: "Nhi Pham",
    role: "Technical Lead · Full Stack Developer",
    location: "Vietnam",
    tagline:
        "Technical Lead with 3+ years of full stack experience building web platforms and AI-powered products with React, Node.js, TypeScript and AWS.",
    bio: [
        "I lead a team of five developers at Wavenet, a leading Taiwanese technology corporation, where we build AI-powered business systems, from LLM-driven quotation automation to candidate–job matching for HR.",
        "Before that, I spent two years at Swoop Aero, an Australian aviation startup, building the fleet management, logistics and operations tools behind mission-critical drone operations.",
        "I enjoy working with international teams, and I care about clean, reliable software that makes a real difference to the people using it.",
    ],
    email: "hoangainhipham14@gmail.com",
    github: "https://github.com/hoangainhipham14",
    linkedin: "https://www.linkedin.com/in/hoangainhipham/",
    resumeUrl: "/resume.pdf",
    // Optional: a Formspree (https://formspree.io) endpoint such as
    // "https://formspree.io/f/abcdwxyz". When empty, the contact form opens
    // the visitor's email client with the message pre-filled instead.
    formEndpoint: "",
    openToWork: true,
};

export default profile;
