const { z } = require("zod")

const validate = (schema) => (req, res, next) => {
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    const { fieldError } = z.flattenError(parsed.error)
    return res.status(400).json({
      message: "Validation error",
      error: fieldError
    });
  }
  req.body = parsed.data;
  next();
};

module.exports = { validate }