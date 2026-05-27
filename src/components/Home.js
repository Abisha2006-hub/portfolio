import profile from "../assets/profile.jpg.jpeg";
import React from "react";
import { motion } from "framer-motion";

function Home() {
  return (
    <motion.section
      className="home"
      initial={{ opacity: 0, y: 80 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
    >

      <div className="hero-content">
        <img
         src={profile}
         alt="Abisha"
         className="profile-image"
       />  

        <h1>
          Hi, I'm <span>Abisha</span>
        </h1>

        <h2>Aspiring Full Stack Developer</h2>

        <p>
          I build beautiful and responsive web applications
          with modern technologies.
        </p>

        <button>Explore My Work</button>

      </div>

    </motion.section>
  );
}

export default Home;