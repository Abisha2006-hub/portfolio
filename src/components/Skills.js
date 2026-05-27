import React from "react";

function Skills() {
  return (
    <section className="skills">

      <h2>My Skills</h2>

      <div className="skills-container">

        <div className="skill-card">
          <h3>HTML</h3>

          <p>
            I use HTML to create structured and semantic
            web pages with clean layouts, forms, tables,
            navigation bars, and responsive content.
          </p>
        </div>

        <div className="skill-card">
          <h3>CSS</h3>

          <p>
            I design modern and responsive user interfaces
            using CSS, Flexbox, Grid, animations, hover
            effects, gradients, and mobile-friendly layouts.
          </p>
        </div>

        <div className="skill-card">
          <h3>JavaScript</h3>

          <p>
            I use JavaScript to build interactive web
            applications with dynamic functionality,
            DOM manipulation, events, and API integration.
          </p>
        </div>

        <div className="skill-card">
          <h3>React</h3>

          <p>
            I develop component-based frontend applications
            using React, reusable components, hooks,
            routing, and responsive modern UI design.
          </p>
        </div>

        <div className="skill-card">
          <h3>Spring Boot</h3>

          <p>
            I build backend REST APIs using Spring Boot,
            including authentication, database connectivity,
            CRUD operations, and secure web services.
          </p>
        </div>

        <div className="skill-card">
          <h3>MySQL</h3>

          <p>
            I work with MySQL databases for storing,
            managing, and retrieving application data
            using queries, relationships, and tables.
          </p>
        </div>

      </div>

    </section>
  );
}

export default Skills;