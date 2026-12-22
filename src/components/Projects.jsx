import { PROJECTS } from '../data/projects';
import './Projects.css';

function Projects() {
  return (
    <section id="projects" className="section projects">
      <div className="container">
        <h2 className="section-heading">Projects</h2>

        <div className="projects-grid">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className={`project-card${
                project.featured ? ' project-card--featured' : ''
              }`}
            >
              <div className="project-body">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>

                <ul className="project-highlights">
                  {project.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>

                <dl className="project-meta">
                  {project.meta.map((item) => (
                    <div className="project-meta-row" key={item.label}>
                      <dt>{item.label}</dt>
                      <dd>{item.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
