import { useNavigate } from "react-router-dom";

function About() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <h1>About Me</h1>

      <p>
        I am a passionate and professional Full Stack Software Developer with
        experience in building modern web applications. I enjoy creating
        responsive, user-friendly, and efficient software solutions that solve
        real-world problems. My work focuses on writing clean, maintainable code
        while continuously learning new technologies and improving development
        practices. I specialize in designing scalable frontend and backend
        systems and am committed to delivering high-quality digital experiences.
      </p>

      <button onClick={() => navigate("/")}>Back to Home</button>
    </div>
  );
}

export default About;