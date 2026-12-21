exports.findAll = async (req, res, next) => {
  try {
    console.log("estas en conversation")

    const result = { name: "hola" }

    res.status(200).send(result)
  } catch (err) {
    next(err)
  }
}

exports.findOne = async (req, res, next) => {
  try {
    console.log(req.params.id)

    const result = { name: "Hola estas en one de conversation" }

    res.status(200).send(result)
  } catch (err) {
    next(err)
  }
}

exports.delete = async (req, res, next) => {
  try {
    console.log(req.params.id)

    const result = { name: 'Edu' }

    res.status(200).send(result)
  } catch (err) {
    next(err)
  }
}