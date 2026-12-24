import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import authServices from "../api/authServices";

const NEXT_STATUS = {
  open: "in_progress",
  in_progress: "resolved"
};

function AdminUpdateStatus() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    let ignore = false;

    async function load() {
      setError("");
      setLoading(true);
      try {
        const response = await authServices.admingetComplaintbyId(id, { signal: controller.signal });
        if (ignore) return;
        const currentStatus = response.data.complaint.status;
        setStatus(currentStatus);
        console.log("status", currentStatus);
      } catch (error) {
        console.error(error.message || "Unable to get status");
        setError(error.message);
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    load();
    return () => {
      ignore = true;
      controller.abort();
    }
  }, [id]);

  const nextStatus = NEXT_STATUS[status]

  async function handleUpdate() {
    if (!nextStatus) return;
    setError("");
    setSubmitting(true);
    try {
      const response = await authServices.adminUpdateStatus(id, nextStatus);
      console.log(response.data)
      navigate("/admin");
    } catch (error) {
      console.error(error.message || "Update status failed");
      setError(error.message)
    } finally {
      setSubmitting(false)
    }
  }

  function handleSubmit() {
    navigate('/admin')
  }

  if (loading) return <p>Loading complaint...</p>

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 max-w-md mx-auto">
      <div className="bg-white rounded-xl shadow-md p-8">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Update Complaint Status</h2>
        <div className="mb-4">
          <p className="text-gray-600 mb-2">Complaint ID: {id}</p>
          <p className="text-gray-500">Current status: <strong className="font-medium">{status}</strong></p>
        </div>

        {error && <p className="text-red-600 text-sm mb-4">{error}</p>}
        {nextStatus ? (
          <button type="button" onClick={handleUpdate} disabled={submitting} className="w-full py-3 rounded-md bg-blue-600 text-white hover:bg-blue-700 transition-colors disabled:opacity-50">
            {submitting ? "Updating..." : `Mark as ${nextStatus.replace("_", " ")}`}
          </button>
        ) : (
          <p>No further Transition available</p>
        )}
        <button onClick={handleSubmit} className="mt-4 w-full py-3 rounded-md bg-gray-200 text-gray-700 hover:bg-gray-300 transition-colors">
          Go to admin page
        </button>
      </div>
    </div>
  )
}

export default AdminUpdateStatus;
