exports.findOne = async (req, res, next) => {
  try {
    console.log(req.params.id)
    const result = { name: "hola" }

    res.status(200).send(result)
  } catch (err) {
    next(err)
  }
}