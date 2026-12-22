const express = require("express")
const { registerUser, loginUser } = require("../controller/userController")
const { residentCo } = require("../controller/residentController")
const { authMiddleware, authorizeRoles } = require("../middleware/userMiddleware")

const router = express.Router();

router.post('/register', registerUser)
router.post('/login', loginUser)
router.get('/resident', authMiddleware, authorizeRoles("resident"), residentCo)

module.exports = router;

