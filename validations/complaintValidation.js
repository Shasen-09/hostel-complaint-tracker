const { z } = require("zod")

const complaintValidator = z.object({
  title: z.string().trim().max(100, "Exceeded the title limit").min(1, "Title is required"),
  category: z.enum(["plumbing", "electrical", "internet", "furniture", "food", "other"]).default("other"),
  room: z.number().min(1, "Room no. is required"),
  description: z.string().trim().max(1000, "Description limit exceeded").min(1, "Description is required"),
})

module.exports = { complaintValidator }