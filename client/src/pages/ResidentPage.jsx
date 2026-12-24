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
      setLoading(false);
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
      <div className="bg-white rounded-xl shadow-md p-6 mb-6">
        <h1 className="text-xl font-bold text-gray-800 mb-4">Register Complaint</h1>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col space-y-1">
            <label htmlFor="title" className="text-sm font-medium text-gray-700">Complaint Title</label>
            <input type="text" id="title" placeholder="Type your complaint" onChange={(e) => setTitle(e.target.value)} required className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <div className="flex flex-col space-y-1">
            <label htmlFor="category" className="text-sm font-medium text-gray-700">Category</label>
            <select id="category" value={category} onChange={(e) => setCategory(e.target.value)} required className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
              <option value="" disabled>Select category</option>
              <option value="plumbing">Plumbing</option>
              <option value="electrical">Electrical</option>
              <option value="internet">Internet</option>
              <option value="furniture">Furniture</option>
              <option value="food">Food</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div className="flex flex-col space-y-1 md:col-span-2">
            <label htmlFor="room" className="text-sm font-medium text-gray-700">Room No.</label>
            <input type="number" id="room" placeholder="Room no." onChange={(e) => setRoom(e.target.value)} required className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <div className="flex flex-col space-y-1 md:col-span-2">
            <label htmlFor="description" className="text-sm font-medium text-gray-700">Description</label>
            <input type="text" id="description" placeholder="Description..." onChange={(e) => setDescription(e.target.value)} required className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>

          {error && <p className="md:col-span-2 text-red-600 text-sm">{error}</p>}

          <button type="submit" disabled={loading} className="md:col-span-2 w-full py-3 rounded-md bg-blue-600 text-white hover:bg-blue-700 transition-colors disabled:opacity-50">
            {loading ? "Fetching data..." : "Submit Complaint"}
          </button>
        </form>
      </div>

      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-lg font-bold text-gray-800 mb-4">My Complaints</h2>
        {complaintError && <p className="text-red-600 text-sm mb-4">{complaintError}</p>}
        {complaints.length === 0 && <p className="text-gray-500">No complaints yet.</p>}
        {complaints.map((complaint) => (
          <div key={complaint.id} className="border border-gray-200 rounded-lg p-4 mb-3">
            <div className="flex justify-between items-start mb-2">
              <h2 className="text-base font-semibold text-gray-800">{complaint.title}</h2>
              {statusBadge(complaint.status)}
            </div>
            <p className="text-sm text-gray-600 mb-1"><strong>Room:</strong> {complaint.room}</p>
            <p className="text-sm text-gray-600 mb-1"><strong>Category:</strong> {complaint.category}</p>
            <p className="text-sm text-gray-700 mb-1">{complaint.description}</p>
            <p className="text-xs text-gray-500">By: {complaint.complaintIssuedBy}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ResidentPage;