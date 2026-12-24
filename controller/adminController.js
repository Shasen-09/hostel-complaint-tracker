const complaintModel = require("../models/complaints")

const adminPanel = async (req, res) => {
  try {
    const complaints = await complaintModel.find({}).populate("createdBy", "name room").sort({ createdAt: -1 })
    if (!complaints) {
      return res.status(400).json({
        message: "No complaints"
      })
    }
    const complaintResponse = complaints.map((complaint) => ({
      id: complaint._id,
      room: complaint.room,
      category: complaint.category,
      title: complaint.title,
      description: complaint.description,
      complaintIssuedBy: complaint.createdBy?.name,
    }))
    return res.status(200).json(complaintResponse)
  } catch (error) {
    console.error("Error:", error.message);
    res.status(500).json({
      message: "Failed to load complaints"
    })
  }
}

const updateStatusAdmin = async (req, res) => {
  try {
    const { status } = req.body;
    const getComplaint = await complaintModel.findById(req.params.id);
    if (!getComplaint) {
      return res.status(400).json({
        message: "Complaint not found with this Id"
      })
    }

    if (!status) {
      return res.status(400).json({
        message: "Status cannot be empty"
      })
    }
    const nextStatus = { open: "in_progress", in_progress: "resolved" };
    if (nextStatus[getComplaint.status] !== status) {
      return res.status(400).json({
        message: "Status is blocked"
      })
    }
    getComplaint.status = status;
    if (getComplaint.status === "resolved") getComplaint.resolvedAt = new Date();
    await getComplaint.save()
    res.json({
      id: getComplaint._id,
      room: getComplaint.room,
      category: getComplaint.category,
      title: getComplaint.title,
      description: getComplaint.description,
      status: getComplaint.status,
      resolvedAt: getComplaint.resolvedAt,
    })
  } catch (error) {
    console.error("Error:", error.message);
    res.status(500).json({
      message: "Update Status failed"
    })
  }
}

const getComplaintbyId = async (req, res) => {
  const complaint = await complaintModel.findById(req.params.id);
  if (!complaint) {
    return res.status(403).json({
      message: "No complaint through this id"
    });
  }
  const complaintResponse = {
    id: complaint._id,
    room: complaint.room,
    category: complaint.category,
    title: complaint.title,
    description: complaint.description,
    status: complaint.status,
    resolvedAt: complaint.resolvedAt,

  }
  res.status(200).json({
    message: "Found complaint",
    complaint: complaintResponse
  })

}

module.exports = { adminPanel, updateStatusAdmin, getComplaintbyId }