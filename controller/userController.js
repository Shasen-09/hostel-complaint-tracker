const { registerUserSchema, loginUserSchema } = require("../validations/userValidation")
const userModel = require("../models/user")
const bcrypt = require("bcrypt")

const registerUser = async (req, res) => {

  const parsed = registerUserSchema.safeParse(req.body);
  if (!parsed.success) {
    const { fieldErrors } = z.flattenError(parsed.error)
    return res.status(400).json({
      message: "Validation failed",
      errors: fieldErrors,
    });
  }
  try {
    const { name, email, password, room, role } = parsed.data;
    const existingUser = await userModel.findOne({ email })
    if (existingUser) {
      return res.status(409).json({
        message: "Email already exist"
      })
    }

    const salt = await bcrypt.genSalt(10);
    const hashed_password = await bcrypt.hash(password, salt);

    const user = await userModel.create({ name, email, password: hashed_password, room: room ?? null, role });

    const apiResponseUser = {
      id: user._id,
      name: user.name,
      email: user.email,
      room: user.room,
      role: user.role,
      createdAt: user.createdAt,
      updatedAT: user.updatedAT,
    };

    return res.status(200), json({
      message: "User created",
      user: apiResponseUser
    })
  } catch (error) {
    console.error("Error:", error.message)
    res.status(500).json({
      message: "Failed to create user"
    })
  }
}

const loginUser = async (req, res) => {
  const parsed = await loginUserSchema.safeParse(req.body);
  if (!parsed.success) {
    const { fieldErrors } = z.flattenError(parsed.error)
    return res.status(400).json({
      message: "Validation failed",
      errors: fieldErrors,
    })
  }

  try {
    const { email, password } = parsed.data;
    const user = await userModel.findOne({ email });
    if (!user) {
      return res.status(401).json({
        message: "User not found"
      })
    }
    const passwordMatch = await bcrypt.compare(password, user.password)
    if (!passwordMatch) {
      return res.status(404).json({
        message: "Invalid email or password"
      })
    }
    return res.status(200).json({
      message: "Login Succesful",
      user: {
        name: user.name,
        email: user.email,
        room: user.room
      }
    })


  } catch (error) {
    console.log("Login error:", error.message);
    res.status(500).json({
      message: "Login failed"
    })
  }
}

module.exports = { registerUser, loginUser }