import { Link } from "react-router-dom";

function Error404() {
  return (
    <div className="error-container">
      <div className="error-box">
        <h1>404</h1>
        <p>
          Oops! The page you are looking for does not exist or has been moved.
        </p>

        <Link to="/">Return Home</Link>
      </div>
    </div>
  );
}

export default Error404;