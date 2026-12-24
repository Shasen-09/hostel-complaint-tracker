import { useState, useEffect } from "react";
import authServices from "../api/authServices";


function ResidentPage() {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [room, setRoom] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [complaintError, setComplaintError] = useState("");
  const [loading, setLoading] = useState(false);
  const [complaints, setComplaint] = useState([]);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const response = await authServices.residentAuth({ title, category, room: Number(room), description });
      const data = response.data;
      console.log("resident response", data)

    } catch (error) {
      setError(error.message || "Unable to load")
    } finally {
      setLoading(false)
    }
  }

  async function handleComplaintButton() {
    setComplaintError("");
    setLoading(true);
    try {
      const response = await authServices.residentComplaint();
      const data = response.data;
      setComplaint(data.complaints)
    } catch (error) {
      console.error(error.message || "Unable to get complaints");
      setComplaintError(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    handleComplaintButton();
  }, [])

  return (
    <>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Type your complaint" onChange={(e) => setTitle(e.target.value)} required />
        <input type="text" placeholder="Type category" onChange={(e) => setCategory(e.target.value)} required />
        <input type="number" placeholder="Room no." onChange={(e) => setRoom(e.target.value)} required />
        <input type="text" placeholder="Description..." onChange={(e) => setDescription(e.target.value)} required />

        {error && <p>{error}</p>}

        <button type="submit" disabled={loading}>{loading ? "fetching data" : "Fetch"}</button>
        {complaints.map((complaint) => (
          <div key={complaint.id}>
            <p>{complaint.complaintIssuedBy}</p>
            <h2>{complaint.title}</h2>
            <p>{complaint.room}</p>
            <p>{complaint.category}</p>
            <p>{complaint.description}</p>
          </div>
        ))}

      </form>

      <div>
        <button onClick={handleComplaintButton} disabled={loading}>{loading ? "Getting all data" : "get"}</button>
      </div>
    </>
  )
}

export default ResidentPage;