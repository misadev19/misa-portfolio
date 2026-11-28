import { useState, useEffect } from "react";
import { FaGithub } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";

import { translations } from "../i18n";
import { useLanguage } from "../context/useLanguage";

import SectionTransition from "./SectionTransition";
import { projects } from "../data/projectData";

export default function Projects() {
  const { language } = useLanguage();
  const t = translations[language];
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="projects">
      <div className="projects-heading">
        <span className="about-eyebrow">PROJECTS</span>
        <h2 className="logo">Projects</h2>
        <p className="projects-description">{t.projects.description}</p>
      </div>

      <div className="project-grid">
        {projects.map((project) => {
          const isFeatured = project.id === "meno";

          return (
            <div
              key={project.id}
              className={`project-card ${
                isFeatured ? "project-card-featured" : ""
              }`}
              onClick={() => setSelectedProject(project)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedProject(project);
                }
              }}
            >
              <div className="project-image">
                <img src={project.image} alt={project.title[language]} />

                <div className="project-overlay">
                  <p>{t.projects.viewDetail}</p>
                </div>
              </div>

              <div className="project-card-info">
                {isFeatured && (
                  <span className="project-featured-label">
                    FEATURED PROJECT
                  </span>
                )}

                <h3>{project.title[language]}</h3>

                {isFeatured && (
                  <p className="project-card-description">
                    {t.projects.featuredDescription}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {selectedProject && (
        <div className="modal" onClick={() => setSelectedProject(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button
              className="close-btn"
              onClick={() => setSelectedProject(null)}
              aria-label={t.projects.close}
            >
              ✕
            </button>

            <div className="modal-scroll">
              <img
                src={selectedProject.image}
                alt={selectedProject.title[language]}
                className="modal-image"
              />

              <h2>{selectedProject.title[language]}</h2>

              <p className="modal-description">
                {selectedProject.description[language]}
              </p>

              <p className="tech-stack">
                {t.projects.techStack}
                {selectedProject.techStack}
              </p>

              <div className="modal-links">
                {(selectedProject.url || selectedProject.appStore) && (
                  <a
                    href={
                      selectedProject.id === "meno"
                        ? selectedProject.appStore[language]
                        : selectedProject.url
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {selectedProject.id === "meno" ? "App Store" : "Live Demo"}
                    <FiExternalLink />
                  </a>
                )}

                {selectedProject.github && (
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub <FaGithub />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      <SectionTransition />
    </section>
  );
}
