import { useState } from "react";
import { useNavigate } from "react-router-dom";
import authServices from "../api/authServices";

function ResidentPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmpassword, setConfirmPassword] = useState("");
  const [room, setRoom] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (password !== confirmpassword) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);
    try {
      await authServices.registerAuth({
        name: name.trim(),
        email: email.trim(),
        password,
        confirmpassword,
        room: Number(room),
      });
      navigate("/login");
    } catch (err) {
      const message =
        err?.response?.data?.message || err?.message || "Unable to register";
      console.error(message);
      setError(message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Type your name..."
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <input
        type="email"
        placeholder="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <input
        type="password"
        placeholder="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />
      <input
        type="password"
        placeholder="confirm password"
        value={confirmpassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
        required
      />
      <input
        type="number"
        placeholder="Room no."
        value={room}
        onChange={(e) => setRoom(e.target.value)}
        required
      />

      {error && <p>{error}</p>}

      <button type="submit" disabled={loading}>
        {loading ? "Registering..." : "Register"}
      </button>
    </form>
  );
}

export default ResidentPage;