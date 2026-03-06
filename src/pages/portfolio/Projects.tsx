import { useNavigate } from "react-router-dom";

function Projects() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <h2>My Projects</h2>

      <p>
        Below are some projects I have built during my development journey.
        These projects demonstrate practical application of modern web
        development technologies and design principles.
      </p>

      <ul>
        <li>Portfolio Website — Personal developer showcase platform</li>
        <li>E-commerce Platform — Shopping cart web application</li>
        <li>AI Model — Experimental artificial intelligence project</li>
      </ul>

      <button onClick={() => navigate("/")}>Back to Home</button>
    </div>
  );
}

export default Projects;
