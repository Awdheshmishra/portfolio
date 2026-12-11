import { useEffect, useMemo, useState } from "react";
import { projects } from "../data/portfolio.js";

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const filters = useMemo(
    () => ["All", ...new Set(projects.map((project) => project.category))],
    [],
  );
  const visibleProjects =
    filter === "All"
      ? projects
      : projects.filter((project) => project.category === filter);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    document
      .querySelectorAll(".project-card.reveal:not(.is-visible)")
      .forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, [filter]);

  return (
    <section className="section" id="work">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">02 / Selected work</p>
          <h2>A few things I&apos;ve been making.</h2>
          <p>
            Real products and experiments that reflect my curiosity across
            software, AI, and interactive web experiences.
          </p>
        </div>
        <div className="filter-row" role="group" aria-label="Filter projects">
          {filters.map((item) => (
            <button
              aria-pressed={filter === item}
              className={`filter-button${filter === item ? " selected" : ""}`}
              key={item}
              onClick={() => setFilter(item)}
              type="button"
            >
              {item}
            </button>
          ))}
        </div>
        <div className="project-grid" aria-live="polite">
          {visibleProjects.map((project) => (
            <article className="project-card reveal" key={project.title}>
              <div className="project-visual">
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  loading="lazy"
                  width="800"
                  height="450"
                />
                <span className="project-index mono">
                  {project.number} / PROJECT
                </span>
                <div className="project-title">
                  <h3>{project.title}</h3>
                  {project.subtitle && <span>{project.subtitle}</span>}
                </div>
              </div>
              <div className="project-body">
                <p>{project.description}</p>
                <div className="tags" aria-label="Technologies">
                  {project.tags.map((tag) => (
                    <span className="tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="project-links">
                  {project.live && (
                    <a href={project.live} target="_blank" rel="noreferrer">
                      Live project <Arrow />
                    </a>
                  )}
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noreferrer">
                      GitHub <Arrow />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
