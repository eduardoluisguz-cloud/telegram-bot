global.__basedir = __dirname // para tener la ruta base del proyecto

const app = require('./src/app') // Separa en archivos la responsabilidad y que con esto haces la llamada 
const PORT = process.env.PORT || 8080 // No se ejecutara esta linea hasta que no termine la linea superior 

const server = app.listen(PORT, () => {
  console.log('El servidor está corriendo en el puerto 8080.')
})