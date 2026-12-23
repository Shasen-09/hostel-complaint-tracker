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

module.exports = { residentCo }