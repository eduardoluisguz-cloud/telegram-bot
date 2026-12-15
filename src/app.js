const express = require('express') // Se esta importando la libreria express y la estoy defininiendo en una funcion 

const app = express() // Declaro una variable que define la funcion express es decir la arranco 
//mediando la conts app puedo empezar a configurar mi funcion de express

const routes = require('./routes') // routes es donde se almacenan los endpoints 

app.use(express.json({ limit: '10mb', extended: true})) // Esta linea es la que me permite poder pasar json al servidor  es decir que el servidor pueda recibir peticiones en formato jsone 

app.use('/api', routes) // se define la ruta '/api' y se le asignan todas las rutas definidas en el archivo routesutes)

module.exports = app

// la responsabilidad de este archivo es la de poner en marcha express 