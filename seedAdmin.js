const mongoose = require("mongoose")
const userModel = require("./models/user")
const bcrypt = require("bcrypt")
const dotenv = require("dotenv")

dotenv.config()

const admin = async () => {
  const con = await mongoose.connect(process.env.MONGO_URI);
  const email = process.env.ADMIN_EMAIL.toLowerCase();

  const user = await userModel.findOne({ email });
  if (!user) {
    const salt = await bcrypt.genSalt(10);
    const hashed_password = await bcrypt.hash(process.env.ADMIN_PASSWORD, salt);

    const adminUSer = await userModel.create({
      name: "admin", email, password: hashed_password, role: "admin"
    });
  }
  await mongoose.disconnect();
};

admin();