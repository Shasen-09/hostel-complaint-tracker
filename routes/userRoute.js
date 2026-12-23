const express = require("express")
const { registerUser, loginUser } = require("../controller/userController")
const { registerUserSchema, loginUserSchema } = require("../validations/userValidation")
const { validate } = require("../middleware/validate")


const router = express.Router();

router.post('/register', validate(registerUserSchema), registerUser)
router.post('/login', validate(loginUserSchema), loginUser)

module.exports = router;

