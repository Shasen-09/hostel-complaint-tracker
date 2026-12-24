
import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import authServices from "../api/authServices";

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
      setLoading(false);
    }
  });

  useEffect(() => {
    const controller = new AbortController();
    fetchAllComplaint(controller.signal);

    return () => controller.abort()
  }, []);

  const statusBadge = (status) => {
    const variants = {
      open: "bg-blue-100 text-blue-700",
      in_progress: "bg-yellow-100 text-yellow-700",
      resolved: "bg-green-100 text-green-700",
    };
    const label = (status || "open").replace("_", " ").replace(/\b\w/g, (c) => c.toUpperCase());
    return <span className={`px-2 py-1 rounded text-xs font-semibold ${variants[status] || "bg-gray-100 text-gray-700"}`}>{label}</span>;
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 max-w-4xl mx-auto">
      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-800">All Complaints</h2>
          <button onClick={() => fetchAllComplaint()} disabled={loading} className="py-2 px-4 rounded-md bg-blue-600 text-white hover:bg-blue-700 transition-colors disabled:opacity-50">
            {loading ? "Refreshing" : "Refresh all complaints"}
          </button>
        </div>
        {error && <p className="text-red-600 text-sm mb-4">{error}</p>}

        {complaints.length === 0 && <p className="text-gray-500">No complaints found.</p>}
        {complaints.map((complaint) => (
          <div key={complaint.id} className="border border-gray-200 rounded-lg p-4 mb-3">
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-base font-semibold text-gray-800">{complaint.title}</h3>
              {statusBadge(complaint.status)}
            </div>
            <p className="text-sm text-gray-600 mb-1"><strong>Room:</strong> {complaint.room}</p>
            <p className="text-sm text-gray-600 mb-1"><strong>Category:</strong> {complaint.category}</p>
            <p className="text-sm text-gray-700 mb-1">{complaint.description}</p>
            <p className="text-xs text-gray-500 mb-2">By: {complaint.complaintIssuedBy}</p>
            <button onClick={() => { navigate(`/admin/updatestatus/${complaint.id}`) }} className="py-2 px-4 rounded-md bg-blue-600 text-white hover:bg-blue-700 transition-colors">Update Status</button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default AdminPage;