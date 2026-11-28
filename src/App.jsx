import { lazy, Suspense } from "react";
import PageSEO from "./components/PageSEO";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import MeshDrift from "./components/MeshDrift";
import "./App.css";

const ProductionDetails = lazy(() => import("./pages/ProductionDetails"));
const Projects = lazy(() => import("./pages/Projects"));
const ProjectDetails = lazy(() => import("./pages/ProjectDetails"));
const Interactions = lazy(() => import("./pages/Interactions"));
const CatchUp = lazy(() => import("./pages/CatchUp"));

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <MeshDrift />
        <Navbar />

        <main>
          <Suspense fallback={<div role="status" style={{ minHeight: "100svh" }} aria-label="Loading page" />}>
          <Routes>
            <Route
              path="/sandbox/:slug"
              element={<ProjectDetails />}
            />
            <Route
              path="/"
              element={
                <>
                  <PageSEO
                    title="Kavija Geethika | Aspiring Software Engineer &amp; Co-Founder of ARQENO"
                    description="Portfolio of Kavija Geethika, aspiring software engineer and Co-Founder &amp; CEO of ARQENO, focused on full-stack development, software quality engineering, and network security."
                    canonical="https://kavija.arqeno.work/"
                  />

                  <Home />
                </>
              }
            />

            <Route
              path="/sandbox"
              element={
                <>
                  <PageSEO
                    title="Sandbox | kavijfr"
                    description="Explore software and web development projects by Kavija, including LocalHub, Moodflix, GitHub Account Viewer, management systems, and more."
                    canonical="https://kavija.arqeno.work/sandbox"
                  />

                  <Projects />
                </>
              }
            />

            <Route
            path="/production"
            element={
              <>
                <PageSEO
                  title="Production | kavijfr"
                  description="Commercial work, collaborations, and real-world systems by Kavija."
                  canonical="https://kavija.arqeno.work/production"
                />

                <Interactions />
              </>
            }
            />

            <Route
              path="/interactions/isuru-villa"
              element={<Navigate to="/production/isuru-villa" replace />}
            />

            <Route
              path="/catch-up"
              element={
                <>
                  <PageSEO
                    title="Catch-up | kavijfr"
                    description="Connect with Kavija."
                    canonical="https://kavija.arqeno.work/catch-up"
                  />
                  <CatchUp />
                </>
              }
            />

            <Route
              path="/projects"
              element={<Navigate to="/sandbox" replace />}
            />

            <Route
              path="/stuff"
              element={<Navigate to="/production" replace />}
            />
            <Route path="/production/:slug" element={<ProductionDetails />} />
          </Routes>
          </Suspense>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
