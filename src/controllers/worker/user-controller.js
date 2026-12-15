exports.findOne = async (req, res, next) => {
  try {
    console.log(req.params.id)
    const result = { name: "hola" }

    res.status(200).send(result)
  } catch (err) {
    next(err)
  }
}

//busca datos de un usuario por id en la base de datos, luego envia la respuesta al cliente, todo esto es una funcion 


//MUY IMPORTANTE LA ID NUNCA COMO PARTE DE LA URL 