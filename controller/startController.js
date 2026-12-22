const startController = (req, res) => {
  res.status(200).send('<h1>Initial Server setup </h1>')
}

module.exports = { startController }