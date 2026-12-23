const express = require("express")
const { residentCo } = require("../controller/residentController")
const { adminPanel } = require("../controller/adminController")
const { authMiddleware, authorizeRoles } = require("../middleware/userMiddleware")
const { complaintValidator } = require("../validations/complaintValidation")
const { validate } = require("../middleware/validate")


const router = express.Router();

router.post("/resident", authMiddleware, authorizeRoles("resident"), validate(complaintValidator), residentCo);
router.post("/admin", authMiddleware, authorizeRoles("admin"), adminPanel);

module.exports = router;