const adminPanel = async (req, res) => {
  res.status(200).json({
    message: "Welcome Warden"
  });
}

module.exports = { adminPanel }