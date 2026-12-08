import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "./App";
import projects from "./data/projects";
import profile from "./data/profile";

const renderAt = (path: string) =>
    render(
        <MemoryRouter initialEntries={[path]}>
            <App />
        </MemoryRouter>
    );

beforeAll(() => {
    window.scrollTo = vi.fn();
});

describe("home page", () => {
    it("renders every section", () => {
        renderAt("/");
        expect(
            screen.getByRole("heading", { level: 1, name: `Hi, I'm ${profile.name}` })
        ).toBeInTheDocument();
        for (const name of ["Skills", "Experience", "Projects", "Get in touch"]) {
            expect(screen.getByRole("heading", { level: 2, name })).toBeInTheDocument();
        }
    });

    it("lists every project with a case-study link", () => {
        renderAt("/");
        for (const project of projects) {
            const link = screen.getByRole("link", { name: `Case study: ${project.title}` });
            expect(link).toHaveAttribute("href", `/project/${project.slug}`);
        }
    });

    it("has a section for every navigation link", () => {
        renderAt("/");
        const nav = screen.getByRole("navigation", { name: "Primary" });
        for (const link of nav.querySelectorAll("a")) {
            const id = link.getAttribute("href")?.split("#")[1] ?? "";
            expect(document.getElementById(id)).not.toBeNull();
        }
    });
});

describe("project page", () => {
    it.each(projects)("renders $slug", (project) => {
        renderAt(`/project/${project.slug}`);
        expect(screen.getByRole("heading", { level: 1, name: project.title })).toBeInTheDocument();
    });

    it("shows a 404 for an unknown project", () => {
        renderAt("/project/does-not-exist");
        expect(screen.getByRole("heading", { name: "Page not found" })).toBeInTheDocument();
    });
});

it("shows a 404 for an unknown route", () => {
    renderAt("/nope");
    expect(screen.getByRole("heading", { name: "Page not found" })).toBeInTheDocument();
});
