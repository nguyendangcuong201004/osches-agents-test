import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { ExperienceProvider } from "./contexts/ExperienceContext";
import { PageTransitionProvider } from "./contexts/PageTransitionContext";
import { SoundProvider } from "./contexts/SoundContext";
import { SmoothScroll } from "./lib/smoothScroll";
import { Preloader } from "./components/Preloader";
import { SiteHeader } from "./components/SiteHeader";
import { Menu } from "./components/Menu";
import { CustomCursor } from "./components/CustomCursor";
import { Footer } from "./components/Footer";
import { Home } from "./pages/Home";
import { NotFound } from "./pages/NotFound";
import { getProject } from "./data/projects";

const Work = lazy(() => import("./pages/Work").then((module) => ({ default: module.Work })));
const Studio = lazy(() =>
  import("./pages/Studio").then((module) => ({ default: module.Studio })),
);
const Contact = lazy(() =>
  import("./pages/Contact").then((module) => ({ default: module.Contact })),
);
const ProjectDetail = lazy(() =>
  import("./pages/ProjectDetail").then((module) => ({ default: module.ProjectDetail })),
);

function RouteFallback() {
  return (
    <div className="flex min-h-svh items-center justify-center bg-ink text-paper" role="status">
      <span className="mono-label animate-pulse text-paper/45">NOEMA® — Loading</span>
    </div>
  );
}

function RouteMeta() {
  const location = useLocation();

  useEffect(() => {
    const path = location.pathname;
    let title = "NOEMA® — A Creative Studio for the Senses";

    if (path === "/work") title = "Work — NOEMA®";
    else if (path === "/studio") title = "Studio — NOEMA®";
    else if (path === "/contact") title = "Contact — NOEMA®";
    else if (path.startsWith("/work/")) {
      const project = getProject(path.split("/")[2]);
      title = project ? `${project.title} — NOEMA®` : "Off the map — NOEMA®";
    } else if (path !== "/") {
      title = "Off the map — NOEMA®";
    }

    document.title = title;
  }, [location.pathname]);

  return null;
}

function App() {
  return (
    <BrowserRouter>
      <ExperienceProvider>
        <SoundProvider>
          <PageTransitionProvider>
            <SmoothScroll />
            <RouteMeta />
            <Preloader />
            <SiteHeader />
            <Menu />
            <CustomCursor />
            <div className="noise-layer" aria-hidden="true" />
            <a
              href="#main-content"
              className="fixed left-4 top-4 z-[950] -translate-y-24 bg-signal px-4 py-2 font-mono text-[0.65rem] uppercase tracking-[0.1em] text-ink transition-transform focus:translate-y-0"
            >
              Skip to content
            </a>
            <main id="main-content" tabIndex={-1} className="outline-none">
              <Suspense fallback={<RouteFallback />}>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/work" element={<Work />} />
                  <Route path="/work/:slug" element={<ProjectDetail />} />
                  <Route path="/studio" element={<Studio />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            </main>
            <Footer />
          </PageTransitionProvider>
        </SoundProvider>
      </ExperienceProvider>
    </BrowserRouter>
  );
}

export default App;
