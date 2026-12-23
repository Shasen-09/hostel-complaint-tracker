const express = require("express")
const { residentCo } = require("../controller/residentController")
const { adminPanel, updateStatusAdmin } = require("../controller/adminController")
const { authMiddleware, authorizeRoles } = require("../middleware/userMiddleware")
const { complaintValidator } = require("../validations/complaintValidation")
const { validate } = require("../middleware/validate")
const { z } = require("zod")

const updateStatusValidator = z.object({
  status: z.enum(["in_progress", "resolved"])
})


const router = express.Router();

router.post("/resident", authMiddleware, authorizeRoles("resident"), validate(complaintValidator), residentCo);
router.get("/admin", authMiddleware, authorizeRoles("admin"), adminPanel);
router.patch("/:id/status", authMiddleware, authorizeRoles("admin"), validate(updateStatusValidator), updateStatusAdmin);

module.exports = router;