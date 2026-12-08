import { Routes, Route } from "react-router-dom";
import Navigation from "./components/Navigation";
import Footer from "./components/Footer";
import ScrollManager from "./components/ScrollManager";
import HomePage from "./pages/HomePage";
import ProjectPage from "./pages/ProjectPage";
import NotFound from "./pages/NotFound";

const App = () => (
    <div className="app">
        <a href="#main" className="skip-link">
            Skip to content
        </a>
        <ScrollManager />
        <Navigation />
        <main id="main" className="container" tabIndex={-1}>
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/project/:slug" element={<ProjectPage />} />
                <Route path="*" element={<NotFound />} />
            </Routes>
        </main>
        <Footer />
    </div>
);

export default App;
