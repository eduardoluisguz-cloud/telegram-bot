exports.findOne = async (req, res, next) => {
  try {
    console.log(req.params.id)
    console.log(req.params.categoria)

    const result = { name: "Hola como estas" }

    res.status(200).send(result)
  } catch (err) {
    next(err)
  }
}

exports.create = async (req, res, next) => {
  try {
    console.log(req.body)

    const result = { name: "estas en create" }

    res.status(200).send(result)
  } catch (err) {
    next(err)
  }
}

exports.findAll = async (req, res, next) => {
  try {
    console.log("despues del middleware")

    const result = { name: "hola" }

    res.status(200).send(result)
  } catch (err) {
    next(err)
  }
}