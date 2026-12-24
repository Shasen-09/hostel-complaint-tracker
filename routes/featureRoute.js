const express = require("express")
const { residentCo, getResidentComplaint } = require("../controller/residentController")
const { adminPanel, updateStatusAdmin, getComplaintbyId } = require("../controller/adminController")
const { authMiddleware, authorizeRoles } = require("../middleware/userMiddleware")
const { complaintValidator } = require("../validations/complaintValidation")
const { validate } = require("../middleware/validate")
const { z } = require("zod")

const updateStatusValidator = z.object({
  status: z.enum(["in_progress", "resolved"])
})


const router = express.Router();

router.post("/resident", authMiddleware, authorizeRoles("resident"), validate(complaintValidator), residentCo);
router.get("/resident/getAllComplaint", authMiddleware, authorizeRoles("resident"), getResidentComplaint);
router.get("/admin/getComplaint", authMiddleware, authorizeRoles("admin"), adminPanel);
router.get("/admin/getComplaint/:id", authMiddleware, authorizeRoles("admin"), getComplaintbyId);
router.patch("/admin/:id/status", authMiddleware, authorizeRoles("admin"), validate(updateStatusValidator), updateStatusAdmin);

module.exports = router;