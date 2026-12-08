import { useEffect } from "react";
import About from "../components/About";
import Skills from "../components/Skills";
import Experience from "../components/Experience";
import Projects from "../components/Projects";
import Contact from "../components/Contact";
import profile from "../data/profile";

const HomePage = () => {
    useEffect(() => {
        document.title = `${profile.name} · ${profile.role}`;
    }, []);

    return (
        <>
            <About />
            <Skills />
            <Experience />
            <Projects />
            <Contact />
        </>
    );
};

export default HomePage;
