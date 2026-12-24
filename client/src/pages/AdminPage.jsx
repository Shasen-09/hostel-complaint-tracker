
import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import authServices from "../api/authServices"

function AdminPage() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const fetchAllComplaint = useCallback(async (signal) => {
    setError("");
    setLoading(true)
    try {
      const response = await authServices.adminGetComplaint({ signal });
      const data = response.data;
      setComplaints(data);
      console.log("Complaint data:", data)

    } catch (error) {
      console.error(error.message || "Unable to get complaints");
      setError(error.message)
    } finally {
      setLoading(false)
    }
  });

  useEffect(() => {
    const controller = new AbortController();
    fetchAllComplaint(controller.signal);

    return () => controller.abort()
  }, []);

  return (
    <>
      <div>
        <h2>All Complaints</h2>
        {error && <p>{error}</p>}

        <button onClick={() => fetchAllComplaint()} disabled={loading}>{loading ? "Refreshing" : "Refresh all complaints"}</button>

        {complaints.map((complaint) => (
          <div key={complaint.id}>
            <p>{complaint.complaintIssuedBy}</p>
            <h2>{complaint.title}</h2>
            <p>{complaint.room}</p>
            <p>{complaint.category}</p>
            <p>{complaint.description}</p>
            <button onClick={() => { navigate(`/admin/updatestatus/${complaint.id}`) }}> Update Status</button>

          </div>
        ))}
      </div>
    </>
  )
}

export default AdminPage;