const { z } = require("zod")
const complaintModel = require("../models/complaints")
const { complaintValidator } = require("../validations/complaintValidation");
const userModel = require("../models/user");

const residentCo = async (req, res) => {

  const { title, category, room, description } = req.body;
  const user = await userModel.findById(req.user._id).select("room");
  if (!user) {
    return res.status(500).json({
      message: "User not found"
    })
  }
  if (room !== user.room) {
    return res.status(404).json({
      message: "Authorization failed cannot complain by other room numbers."
    });
  }
  const newComplaint = await complaintModel.create({ title, category, room, description, createdBy: user._id })

  const responseComplaint = {
    title: newComplaint.title,
    description: newComplaint.description,
    status: newComplaint.status

  }
  res.status(200).json({
    message: "Complaint created successfully",
    complaint: responseComplaint
  })

}

const getResidentComplaint = async (req, res) => {
  try {
    const userId = req.user._id;
    const myComplaints = await complaintModel.find({ createdBy: userId }).populate("createdBy", "name").sort({ createdAt: -1 });
    if (!myComplaints) {
      return res.status(200).json({
        message: "All complaints"
      })
    }
    const myComplaintsResponse = myComplaints.map((complaint) => ({
      id: complaint._id,
      room: complaint.room,
      category: complaint.category,
      title: complaint.title,
      description: complaint.description,
      status: complaint.status,
      complaintIssuedBy: complaint.createdBy?.name,
    }));
    res.status(200).json({
      message: "All complaints",
      complaints: myComplaintsResponse
    })
  } catch (error) {
    res.status(500).json({
      message: "Server error"
    })
  }

}

module.exports = { residentCo, getResidentComplaint }