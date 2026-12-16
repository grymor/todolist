import { useState } from "react";
import { useAuth } from "../../../context/AuthContext";
import { useNavigate } from "react-router-dom";



export default function LoginForm() {
    const { login } = useAuth();
    const [error, setError] = useState("");
    const [email, setEmail] = useState(""); 
    const [password, setPassword] = useState("");
    const navigate = useNavigate(); 

const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  setError("");
  try {
    await login(email, password);
    navigate("/");
  } catch {
    setError("Could not sign in. Check your email and password, or try again later.");
  }
};

  return (
    <form onSubmit={handleSubmit} className="login-form">
      <input
        type="email"
        placeholder="Email"
        className="login-form__input"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="Password"
        className="login-form__input"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      
    {error && <p className="login-form__error">{error}</p>}

      
      <button type="submit" className="btn btn-primary login-form__submit">
        Login
      </button>
    </form>
  );
}
