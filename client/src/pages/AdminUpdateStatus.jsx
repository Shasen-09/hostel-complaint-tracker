import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import authServices from "../api/authServices";

const NEXT_STATUS = {
  open: "in_progress",
  in_progress: "resolved"
}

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
    <>
      <div>Update complaint: {id}</div>
      <p>Current status: {status} </p>

      {error && <p>{error}</p>}
      {nextStatus ?
        <button type="button" onClick={handleUpdate} disabled={submitting}> {submitting ? "Updating..." : `Mark as${nextStatus.replace("_", "")}`}</button> : <p>No further Transition available<button onClick={handleSubmit}>Go to admin page</button></p>}
    </>
  )
}

export default AdminUpdateStatus;