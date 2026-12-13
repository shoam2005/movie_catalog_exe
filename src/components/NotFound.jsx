import { Link } from "react-router";

export default function NotFound() {
  return (
    <div>
      <h2>404 - the page not found</h2>
      <Link to="/">back to home</Link>
    </div>
  );
}