import React, { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "./App.css";
import { showNavigationbar, showBlog } from "./editable-stuff/configurations.json";
import { ThemeProvider } from "./context/ThemeContext";
import Navbar from "./components/Navbar";
import Footer from "./components/home/Footer";
import LoadingSpinner from "./components/LoadingSpinner";
import ScrollToTop from "./components/ScrollToTop";
import FloatingContactButton from "./components/FloatingContactButton";
import AnnouncementBanner from "./components/AnnouncementBanner";
import Toaster from "./components/Toaster";
import CommandPalette from "./components/CommandPalette";
import ShortcutsModal from "./components/ShortcutsModal";
import NotFound from "./components/NotFound";
import { useCommandPalette } from "./hooks/useCommandPalette";
import { useShortcutsHelp } from "./hooks/useShortcutsHelp";
import { useAnalytics } from "./hooks/useAnalytics";
import { useSpotlight } from "./hooks/useSpotlight";

const HomePage = lazy(() => import("./pages/HomePage"));
const AboutPage = lazy(() => import("./pages/AboutPage"));
const ExperiencePage = lazy(() => import("./pages/ExperiencePage"));
const LeadershipPage = lazy(() => import("./pages/LeadershipPage"));
const ProjectsPage = lazy(() => import("./pages/ProjectsPage"));
const SkillsPage = lazy(() => import("./pages/SkillsPage"));
const InterestsPage = lazy(() => import("./pages/InterestsPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const WorkPage = lazy(() => import("./pages/WorkPage"));
const CaseStudyPage = lazy(() => import("./pages/CaseStudyPage"));
const ResumePage = lazy(() => import("./pages/ResumePage"));
const StatusPage = lazy(() => import("./pages/StatusPage"));

const Blog = showBlog ? lazy(() => import("./components/blog/Blog")) : null;
const BlogPost = showBlog ? lazy(() => import("./components/blog/BlogPost")) : null;

const PageWrapper = ({ children }) => <main id="main-content" className="main-content" tabIndex={-1}>{children}</main>;

const AppRouter = () => {
  useAnalytics();
  useSpotlight();
  const commandPalette = useCommandPalette();
  const shortcutsHelp = useShortcutsHelp();

  const withPage = (Component) => (
    <PageWrapper>
      <Suspense fallback={<LoadingSpinner />}>
        <Component />
      </Suspense>
    </PageWrapper>
  );

  return (
    <div className="App">
      <ScrollToTop />
      <AnnouncementBanner />
      {showNavigationbar && <Navbar onOpenCommandPalette={commandPalette.open} />}
      <FloatingContactButton />
      <Toaster />
      <CommandPalette isOpen={commandPalette.isOpen} onClose={commandPalette.close} onOpenShortcuts={shortcutsHelp.open} />
      <ShortcutsModal isOpen={shortcutsHelp.isOpen} onClose={shortcutsHelp.close} />

      <Routes>
        <Route path="/" element={withPage(HomePage)} />
        <Route path="/about" element={withPage(AboutPage)} />
        <Route path="/experience" element={withPage(ExperiencePage)} />
        <Route path="/responsibilities" element={<Navigate to="/skills" replace />} />
        <Route path="/leadership" element={withPage(LeadershipPage)} />
        <Route path="/projects" element={withPage(ProjectsPage)} />
        <Route path="/skills" element={withPage(SkillsPage)} />
        <Route path="/interests" element={withPage(InterestsPage)} />
        <Route path="/contact" element={withPage(ContactPage)} />
        <Route path="/work" element={withPage(WorkPage)} />
        <Route path="/work/:slug" element={withPage(CaseStudyPage)} />
        <Route path="/resume" element={withPage(ResumePage)} />
        <Route path="/status" element={withPage(StatusPage)} />

        {showBlog && Blog && (
          <>
            <Route path="/blog" element={withPage(Blog)} />
            <Route path="/blog/:id" element={withPage(BlogPost)} />
          </>
        )}

        <Route path="*" element={<PageWrapper><NotFound onSearch={commandPalette.open} /></PageWrapper>} />
      </Routes>

      <Footer />
    </div>
  );
};

const App = () => (
  <ThemeProvider>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <AppRouter />
    </BrowserRouter>
  </ThemeProvider>
);

export default App;
