import { useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { useAuth } from "../auth.jsx";

export default function Login() {
  const [name, setName] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || "/movies";

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    login(name.trim());
    navigate(from, { replace: true });
  };

  return (
    <div>
      <h2>login</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="enter user name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button type="submit">log in</button>
      </form>
    </div>
  );
}