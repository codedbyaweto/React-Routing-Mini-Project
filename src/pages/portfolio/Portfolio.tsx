import { useNavigate, Link } from "react-router-dom";

const Portfolio = () => {
  const navigate = useNavigate();

  return (
    <div className="container">
      <h1>Portfolio Dashboard</h1>

      <p>
        Welcome to my portfolio dashboard. From here, you can explore my
        projects, learn more about me, or contact me for collaboration
        opportunities. This section serves as a central navigation hub for my
        personal portfolio website.
      </p>

      <div className="nav-links">
        <Link to="projects">View My Projects</Link>
        <Link to="contact">Contact Me</Link>
      </div>

      <button onClick={() => navigate("/")}>Back to Home</button>
    </div>
  );
};

export default Portfolio;
