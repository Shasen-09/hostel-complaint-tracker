import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import authServices from "../api/authServices"


function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    return () => setError(" ")
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await authServices.loginAuth({ email, password });
      const data = response.data;
      console.log("login response:", response);
      if (data.token) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
      };
      if (data.user.role === "resident") {
        navigate("/resident");
      } else if (data.user.role === "admin") {
        navigate("/admin");
      }

    } catch (error) {
      setError(error.message || "Unable to log in")
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
        <input type="email" placeholder="Enter your email" onChange={(e) => setEmail(e.target.value)} required />
        <input type="password" placeholder="Enter your password" onChange={(e) => setPassword(e.target.value)} required />

        {error && <p>{error}</p>}

        <button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </>
  )
}

export default LoginPage;