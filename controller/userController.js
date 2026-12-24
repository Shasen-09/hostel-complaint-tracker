const { registerUserSchema, loginUserSchema } = require("../validations/userValidation")
const userModel = require("../models/user")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const { z } = require("zod")

const registerUser = async (req, res) => {
  try {
    const { name, email, password, confirmpassword, room } = req.body;
    if (password !== confirmpassword) {
      return res.status(400).json({
        message: "Password do not match"
      })
    }
    const existingUser = await userModel.findOne({ email })
    if (existingUser) {
      return res.status(409).json({
        message: "Email already exist"
      })
    }

    const salt = await bcrypt.genSalt(10);
    const hashed_password = await bcrypt.hash(password, salt);

    const user = await userModel.create({ name, email, password: hashed_password, room: room ?? null, role: "resident" });

    const apiResponseUser = {
      id: user._id,
      name: user.name,
      email: user.email,
      room: user.room,
      role: user.role,
      createdAt: user.createdAt,
      updatedAT: user.updatedAt,
    };

    return res.status(200).json({
      message: "User created",
      user: apiResponseUser
    })
  } catch (error) {
    console.error("Error:", error.message)
    res.status(500).json({
      message: "Server error"
    })
  }
}

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await userModel.findOne({ email });
    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password"
      })
    }
    const passwordMatch = await bcrypt.compare(password, user.password)
    if (!passwordMatch) {
      return res.status(401).json({
        message: "Invalid email or password"
      })
    }
    const token = jwt.sign({ sub: user._id.toString(), role: user.role }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN })
    return res.status(200).json({
      message: "Login Succesful",
      token: token,
      user: {
        name: user.name,
        email: user.email,
        room: user.room,
        role: user.role
      }
    })


  } catch (error) {
    console.log("Login error:", error.message);
    res.status(500).json({
      message: "Server error"
    })
  }
}

module.exports = { registerUser, loginUser }