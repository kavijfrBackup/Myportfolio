import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";

import LineSidebar from "../components/LineSidebar";
import PageSEO from "../components/PageSEO";
import { sandboxProjects } from "../data/projects";
import "./ProjectDetails.css";

function TechnologyTags({ items = [] }) {
  return (
    <ul className="project-tags" aria-label="Technology stack">
      {items.map(item => <li key={item}>{item}</li>)}
    </ul>
  );
}

function ProjectContent({ project }) {
  const [active, setActive] = useState(0);

  const sections = [
    {
      label: "Overview",
      content: (
        <>
          {project.status && (
            <p className="sandbox-detail-status">{project.status}</p>
          )}
          {project.version && <p>Version {project.version}</p>}
          {project.license && <p>License · {project.license}</p>}

          {[project.description].flat().map(paragraph => (
            <p key={paragraph}>{paragraph}</p>
          ))}

          {project.developmentCompany && (
            <p>Development Company: {project.developmentCompany}</p>
          )}

          {project.developmentModel && (
            <p>Development Model: {project.developmentModel}</p>
          )}
        </>
      )
    },
    ...(project.role ? [{
      label: "Development Role",
      content: <p>{project.role}</p>
    }] : []),
    {
      label: "Technology Stack",
      content: project.technologyGroups ? (
        project.technologyGroups.map(group => (
          <div className="sandbox-tech-group" key={group.label}>
            <h3>{group.label}</h3>
            <TechnologyTags items={group.items} />
          </div>
        ))
      ) : <TechnologyTags items={project.tech} />
    },
    ...(project.problemStatement?.length ? [{
      label: "Problem Statement",
      content: (
        <ul className="sandbox-feature-list">
          {project.problemStatement.map(item => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )
    }] : []),
    ...(project.engineeringHighlights?.length ? [{
      label: "Engineering Highlights",
      content: (
        <ul className="sandbox-feature-list">
          {project.engineeringHighlights.map(item => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )
    }] : []),
    ...(project.testingValidation?.length ? [{
      label: "Testing & Validation",
      content: (
        <ul className="sandbox-feature-list">
          {project.testingValidation.map(item => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )
    }] : []),
    ...(project.architecture?.length ? [{
      label: "Architecture",
      content: (
        <ul className="sandbox-feature-list">
          {project.architecture.map(item => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )
    }] : []),
    ...(project.securityImplementation?.length ? [{
      label: "Security Implementation",
      content: (
        <ul className="sandbox-feature-list">
          {project.securityImplementation.map(item => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )
    }] : []),
    ...(project.incidents?.length ? [{
      label: "Incident Response",
      content: project.incidents.map(incident => (
        <div className="sandbox-tech-group" key={incident.title}>
          <h3>{incident.title}</h3>
          <p>{incident.description}</p>
        </div>
      ))
    }] : []),
    ...(project.capabilities?.length ? [{
      label: "Core Features",
      content: (
        <ul className="sandbox-feature-list">
          {project.capabilities.map(feature => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
      )
    }] : [])
  ];

  const actionLabel = project.action?.type === "github"
    ? "Case Study"
    : "Official Product";

  const sidebarItems = [
    ...sections.map(section => section.label),
    ...(project.action ? [actionLabel] : [])
  ];

  function handleSelection(index) {
    if (index === sections.length && project.action) {
      window.open(
        project.action.url,
        "_blank",
        "noopener,noreferrer"
      );
      return;
    }

    setActive(index);
  }

  return (
    <div className="sandbox-detail-layout">
      <aside className="sandbox-detail-sidebar">
        <LineSidebar
          key={`${project.slug}-${active}`}
          items={sidebarItems}
          defaultActive={active}
          onItemClick={handleSelection}
          accentColor="#ffffff"
          textColor="#aaaaaa"
          markerColor="#555555"
          markerLength={36}
          markerGap={8}
          maxShift={12}
          itemGap={22}
          fontSize={0.95}
          ariaLabel="Project details navigation"
        />
      </aside>

      <article className="sandbox-detail-content">
        <div className="sandbox-detail-hero">
          <img
            src={project.image}
            alt=""
            onError={event => {
              event.currentTarget.style.display = "none";
            }}
          />

          <div className="sandbox-detail-heading">
            <span>{project.cardCategory}</span>
            <h1>{project.title}</h1>
            {project.subtitle && <p>{project.subtitle}</p>}
          </div>
        </div>

        <section
          className="sandbox-detail-section"
          key={active}
          aria-labelledby="sandbox-section-heading"
        >
          <h2 id="sandbox-section-heading">
            {sections[active].label}
          </h2>

          {sections[active].content}
        </section>

        {project.action && (
          <a
            className="project-action"
            href={project.action.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {project.action.type === "github"
              ? <FaGithub size={18} />
              : <ExternalLink size={18} />}
            {project.action.type === "github"
              ? "View Case Study"
              : "View Official Product"}
          </a>
        )}
        {project.repository && (
          <a className="project-action" href={project.repository} target="_blank" rel="noopener noreferrer">
            <FaGithub size={18} aria-hidden="true" />
            View Repository
          </a>
        )}
        {project.release && (
          <a className="project-action" href={project.release} target="_blank" rel="noopener noreferrer">
            <ExternalLink size={18} aria-hidden="true" />
            View Official Release
          </a>
        )}
      </article>
    </div>
  );
}

export default function ProjectDetails() {
  const { slug } = useParams();
  const project = sandboxProjects.find(item => item.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  return (
    <section className="sandbox-detail-page">
      <Link to="/sandbox" className="sandbox-back-link">
        <ArrowLeft size={17} />
        Back to Sandbox
      </Link>

      {project ? (
        <>
          <PageSEO
            title={`${project.title} | kavijfr`}
            description={[project.description].flat()[0]}
            canonical={`https://kavija.arqeno.work/sandbox/${project.slug}`}
          />

          <ProjectContent key={slug} project={project} />
        </>
      ) : (
        <h1>Project not found</h1>
      )}
    </section>
  );
}
