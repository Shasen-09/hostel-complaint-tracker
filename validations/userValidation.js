const { z } = require("zod");

const registerUserSchema = z.object({
  name: z.string().trim().min(1, "Name is required"),
  email: z.string().trim().pipe(z.email({ error: "Invalid email" })).transform((v) => v.toLowerCase()),
  password: z.string().min(8, "Password must be atleast 8 characters"),
  confirmpassword: z.string().min(8, "Password must be matching"),
  room: z.number().int().positive()
})

const loginUserSchema = z.object({
  email: z.string().trim().pipe(z.email({ error: "Invalid email" })).transform((v) => v.toLowerCase()),
  password: z.string().min(8, "Password must be atleast 8 characters"),
})


module.exports = {
  registerUserSchema, loginUserSchema
}