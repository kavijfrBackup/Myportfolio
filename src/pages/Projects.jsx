import { useNavigate } from "react-router-dom";
import {
  Workflow,
  Building2,
  Package,
  GraduationCap,
  Store,
  Database,
  Film,
  ShieldCheck,
  Cloud
} from "lucide-react";
import { FaGithub } from "react-icons/fa";

import Masonry from "../components/Masonry";
import { sandboxProjects } from "../data/projects";
import "./Projects.css";

const projectIcons = {
  workflow: Workflow,
  building: Building2,
  package: Package,
  graduation: GraduationCap,
  store: Store,
  database: Database,
  film: Film,
  github: FaGithub,
  shield: ShieldCheck,
  cloud: Cloud
};

const masonryItems = sandboxProjects.map(project => {
  const Icon = projectIcons[project.icon];

  return {
    id: project.slug,
    img: project.image,
    width: project.width,
    height: project.height,
    title: project.title,
    description: project.cardCategory,
    alt: project.title,
    icon: Icon ? <Icon size={25} aria-hidden="true" /> : null
  };
});

export default function Projects() {
  const navigate = useNavigate();

  return (
    <section className="projects-page sandbox-gallery-page">
      <div className="projects-content sandbox-gallery-content">
        <header className="projects-heading">
          <h1>Sandbox</h1>
          <p className="projects-intro">
            A collection of experiments, engineering projects
            and things I've built.
          </p>
        </header>

        <Masonry
          items={masonryItems}
          columns="auto"
          columnWidth={260}
          gap={14}
          radius={16}
          animateFrom="bottom"
          stagger={0.06}
          duration={0.6}
          blurToFocus={true}
          revealOnScroll={true}
          hoverEffect="zoom"
          captions="always"
          lightbox={false}
          draggable={false}
          className="sandbox-masonry"
          onItemClick={item => navigate(`/sandbox/${item.id}`)}
        />
      </div>
    </section>
  );
}
