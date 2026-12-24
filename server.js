const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors")
const morgan = require("morgan");
const connectDB = require("./config/db")

dotenv.config({ quiet: process.env.NODE_ENV === "test" || Boolean(process.env.JEST_WORKER_ID) });
const app = express();


app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

const PORT = process.env.PORT || 3030;

app.get('/api/star', (req, res) => {
  res.status(200).send('<h1>Welcome to the server.</h1>')
});
app.use('/api/user', require("./routes/userRoute"));
app.use('/api/v1', require("./routes/featureRoute"));


app.use((req, res, next) => {
  const err = new Error(`Requested Url not found: ${req.originalUrl}`)
  err.status = 404;
  next(err)
});

app.use((err, req, res, next) => {
  console.error(err);

  const status = err.status || 500;

  res.status(status).json({
    success: false,
    message: status < 500 ? err.message : "Server error",
    errors: null
  });
});

const startServer = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`Server is running in PORT: ${PORT}`);
  })
}

if (require.main === module) {
  startServer();
}

module.exports = app;