import React from "react";

function Projects() {
  return (
    <section className="projects">

      <h2>Projects</h2>

      <div className="projects-container">

        <div className="project-card">
          <h3>Portfolio Website</h3>

          <p>Modern responsive React portfolio.</p>
        </div>

        <div className="project-card">
          <h3>Invoice Categorization System</h3>

          <p>Spring Boot + MySQL backend project.</p>
        </div>

        <div className="project-card">
          <h3>Weather App</h3>

          <p>API-based weather forecasting app.</p>
        </div>
        <div className="project-card">
          <h3>posticky Website</h3>

          <p>ui/ux based frontend react Website.</p>
        </div>

      </div>

    </section>
  );
}

export default Projects;