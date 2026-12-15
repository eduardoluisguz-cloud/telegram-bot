const express = require('express') // Arrancamos otra vez express
const router = express.Router() // defino las rutas // Todas las rutas que se encuentren dentro de router siempre iran precededidas por /api

router.use('/worker/users', require('./worker/users')) // Todos los usuarios que se encuentren dentro de /worker/users siempre iran precedidos por /api

module.exports = router //Exporto las rutas 