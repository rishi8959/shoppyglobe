import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="error-page">
      <h1>404</h1>
      <p>Oops! Page not found.</p>
      <Link to="/">Go Back Home</Link>
    </div>
  );
}
